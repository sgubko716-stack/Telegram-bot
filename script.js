const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg && tg.expand) tg.expand();

const RANKS = [
    { lvl: 1, name: "Стажёр", xp: 100, skin: "🧪" },
    { lvl: 2, name: "Лаборант", xp: 500, skin: "🧪" },
    { lvl: 3, name: "Химик-технолог", xp: 2000, skin: "⚗️" },
    { lvl: 4, name: "Главный синтезатор", xp: 8000, skin: "⚗️" },
    { lvl: 5, name: "Гений генетики", xp: 25000, skin: "🧬" },
    { lvl: 6, name: "Повелитель атомов", xp: 100000, skin: "☢️" }
];

const UPGRADES = [
    { id: "pipette", name: "Точная пипетка", icon: "💧", type: "click", baseCost: 20, power: 1, desc: "+1 🧪 за клик" },
    { id: "burner", name: "Спиртовая горелка", icon: "🔥", type: "auto", baseCost: 50, power: 2, desc: "+2 🧪 в секунду" },
    { id: "centrifuge", name: "Центрифуга", icon: "🌀", type: "auto", baseCost: 250, power: 10, desc: "+10 🧪 в секунду" },
    { id: "cryo", name: "Крио-камера", icon: "❄️", type: "auto", baseCost: 1200, power: 45, desc: "+45 🧪 в секунду" },
    { id: "collider", name: "Мини-коллайдер", icon: "⚛️", type: "auto", baseCost: 6000, power: 220, desc: "+220 🧪 в секунду" }
];

const QUESTS = [
    { id: "q1", name: "Первый синтез", desc: "Накопить 100 капель", target: 100, reward: 150, type: "total" },
    { id: "q2", name: "Юный химик", desc: "Сделать 100 кликов по колбе", target: 100, reward: 300, type: "clicks" },
    { id: "q3", name: "Автоматизация", desc: "Достичь 20 🧪 в секунду", target: 20, reward: 1000, type: "cps" },
    { id: "q4", name: "Научный прорыв", desc: "Накопить 10 000 капель", target: 10000, reward: 5000, type: "total" }
];

let state = JSON.parse(localStorage.getItem('taplab_save_v1')) || {
    balance: 0,
    totalEarned: 0,
    totalClicks: 0,
    xp: 0,
    energy: 100,
    maxEnergy: 100,
    levels: { pipette: 0, burner: 0, centrifuge: 0, cryo: 0, collider: 0 },
    claimedQuests: [],
    lastOnline: Date.now()
};

let boostMultiplier = 1;
let boostTimer = 0;

function getClickPower() {
    return (1 + state.levels.pipette) * boostMultiplier;
}

function getCPS() {
    let base = 0;
    UPGRADES.forEach(u => {
        if (u.type === "auto") base += state.levels[u.id] * u.power;
    });
    return base * boostMultiplier;
}

function checkOfflineIncome() {
    const now = Date.now();
    const diffSec = Math.floor((now - state.lastOnline) / 1000);
    const cps = getCPS();
    if (diffSec > 10 && cps > 0) {
        const maxOfflineSec = Math.min(diffSec, 3600 * 3);
        const earned = maxOfflineSec * cps;
        state.balance += earned;
        state.totalEarned += earned;
        alert(`🧪 Пока вас не было, лаборатория синтезировала +${formatNum(earned)} капель!`);
    }
    state.lastOnline = now;
}

function formatNum(n) {
    n = Math.floor(n);
    if (n >= 1000000) return (n / 1000000).toFixed(2) + "M";
    if (n >= 10000) return (n / 1000).toFixed(1) + "K";
    return n;
}

function getUpgradeCost(u) {
    return Math.floor(u.baseCost * Math.pow(1.45, state.levels[u.id]));
}

function getCurrentRank() {
    for (let i = RANKS.length - 1; i >= 0; i--) {
        if (state.xp >= (i === 0 ? 0 : RANKS[i - 1].xp)) return RANKS[i];
    }
    return RANKS[0];
}

function updateUI() {
    const rank = getCurrentRank();
    document.getElementById('rank-name').innerText = `🔬 Ур. ${rank.lvl}: ${rank.name}`;
    document.getElementById('flask-skin').innerText = rank.skin;

    const prevXp = rank.lvl === 1 ? 0 : RANKS[rank.lvl - 2].xp;
    const progress = Math.min(100, Math.max(0, ((state.xp - prevXp) / (rank.xp - prevXp)) * 100));
    document.getElementById('xp-fill').style.width = progress + "%";
    document.getElementById('xp-text').innerText = `${formatNum(state.xp)} / ${formatNum(rank.xp)} XP`;

    document.getElementById('balance').innerText = formatNum(state.balance);
    document.getElementById('cps').innerText = formatNum(getCPS());
    document.getElementById('click-val').innerText = formatNum(getClickPower());

    document.getElementById('energy').innerText = Math.floor(state.energy);
    document.getElementById('max-energy').innerText = state.maxEnergy;
    document.getElementById('energy-fill').style.width = (state.energy / state.maxEnergy * 100) + "%";

    renderShop();
    renderQuests();

    state.lastOnline = Date.now();
    localStorage.setItem('taplab_save_v1', JSON.stringify(state));
}

function renderShop() {
    const container = document.getElementById('shop-list');
    container.innerHTML = '';
    UPGRADES.forEach(u => {
        const cost = getUpgradeCost(u);
        const canBuy = state.balance >= cost;
        const div = document.createElement('div');
        div.className = 'card-item';
        div.innerHTML = `
            <div class="item-left">
                <div class="item-emoji">${u.icon}</div>
                <div>
                    <div class="item-name">${u.name} <span style="color:#00e676">[Ур. ${state.levels[u.id]}]</span></div>
                    <div class="item-desc">${u.desc}</div>
                </div>
            </div>
            <div class="buy-badge ${canBuy ? '' : 'locked'}">${formatNum(cost)} 🧪</div>
        `;
        div.onclick = () => {
            if (state.balance >= cost) {
                state.balance -= cost;
                state.levels[u.id]++;
                state.xp += 15;
                if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
                updateUI();
            }
        };
        container.appendChild(div);
    });
}

function renderQuests() {
    const container = document.getElementById('quests-list');
    container.innerHTML = '';
    QUESTS.forEach(q => {
        const claimed = state.claimedQuests.includes(q.id);
        let val = 0;
        if (q.type === "total") val = state.totalEarned;
        if (q.type === "clicks") val = state.totalClicks;
        if (q.type === "cps") val = getCPS();

        const ready = val >= q.target && !claimed;
        const div = document.createElement('div');
        div.className = 'card-item';
        div.innerHTML = `
            <div class="item-left">
                <div class="item-emoji">${claimed ? '✅' : '🏆'}</div>
                <div>
                    <div class="item-name">${q.name}</div>
                    <div class="item-desc">${q.desc} (${formatNum(Math.min(val, q.target))}/${formatNum(q.target)})</div>
                </div>
            </div>
            <div class="buy-badge ${claimed ? 'done' : (ready ? '' : 'locked')}">
                ${claimed ? 'Получено' : '+' + formatNum(q.reward) + ' 🧪'}
            </div>
        `;
        div.onclick = () => {
            if (ready) {
                state.claimedQuests.push(q.id);
                state.balance += q.reward;
                state.xp += 50;
                if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
                updateUI();
            }
        };
        container.appendChild(div);
    });
}

document.getElementById('main-flask').addEventListener('pointerdown', (e) => {
    if (state.energy >= 1) {
        const gain = getClickPower();
        state.balance += gain;
        state.totalEarned += gain;
        state.totalClicks++;
        state.xp += 1;
        state.energy -= 1;

        if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
        spawnFloat(e.clientX, e.clientY, `+${gain}`);
        updateUI();
    } else {
        if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
    }
});

function spawnFloat(x, y, text) {
    const el = document.createElement('div');
    el.className = 'floating';
    el.innerText = text;
    el.style.left = (x - 15) + 'px';
    el.style.top = (y - 35) + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 750);
}

const boostBtn = document.getElementById('ad-boost-btn');
boostBtn.addEventListener('click', () => {
    if (boostTimer > 0) return;
    state.balance += 250;
    state.totalEarned += 250;
    state.energy = state.maxEnergy;
    boostMultiplier = 2;
    boostTimer = 30;
    boostBtn.classList.add('active-boost');
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    updateUI();
});

function switchTab(tabName, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
    document.getElementById('tab-' + tabName).classList.add('active');
    btn.classList.add('active');
}

setInterval(() => {
    const cps = getCPS();
    if (cps > 0) {
        state.balance += cps;
        state.totalEarned += cps;
        state.xp += 0.5;
    }
    if (state.energy < state.maxEnergy) {
        state.energy = Math.min(state.maxEnergy, state.energy + 1.5);
    }
    if (boostTimer > 0) {
        boostTimer--;
        boostBtn.innerText = `🔥 ТУРБО-РЕАКЦИЯ x2 АКТИВНА (${boostTimer} сек)`;
        if (boostTimer === 0) {
            boostMultiplier = 1;
            boostBtn.classList.remove('active-boost');
            boostBtn.innerText = "📺 Реклама: Реакция x2 на 30 сек + 250 🧪";
        }
    }
    updateUI();
}, 1000);

checkOfflineIncome();
updateUI();
