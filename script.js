* { box-sizing: border-box; user-select: none; -webkit-tap-highlight-color: transparent; }
body {
    margin: 0; padding: 10px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
    color: #e0f7fa; display: flex; flex-direction: column; justify-content: space-between;
    height: 100vh; overflow: hidden; position: relative;
}
.stars-bg {
    position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0;
    background-image: radial-gradient(1.5px 1.5px at 20px 30px, #ffffff, rgba(0,0,0,0)),
                      radial-gradient(2px 2px at 80px 120px, #80d8ff, rgba(0,0,0,0)),
                      radial-gradient(1px 1px at 160px 60px, #ffffff, rgba(0,0,0,0)),
                      radial-gradient(2px 2px at 240px 190px, #ea80fc, rgba(0,0,0,0));
    background-size: 280px 280px; animation: starDrift 40s linear infinite;
}
@keyframes starDrift { from { background-position: 0 0; } to { background-position: 280px 560px; } }
.comet { position: fixed; font-size: 38px; z-index: 50; cursor: pointer; filter: drop-shadow(0 0 12px #ffea00); animation: cometFly 6s linear forwards; }
.hidden { display: none !important; }
@keyframes cometFly { 0% { top: 15%; left: -50px; transform: rotate(20deg); } 100% { top: 65%; left: 110%; transform: rotate(20deg); } }
.top-card, .tab-content, .nav-bar, .event-banner { position: relative; z-index: 2; }
.top-card { background: rgba(25, 35, 60, 0.75); backdrop-filter: blur(8px); border: 1px solid rgba(124, 77, 255, 0.35); border-radius: 16px; padding: 10px 12px; }
.rank-row { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 800; color: #b388ff; margin-bottom: 5px; }
.top-actions { display: flex; align-items: center; gap: 6px; }
#crystal-badge { background: rgba(0, 176, 255, 0.25); color: #40c4ff; padding: 2px 8px; border-radius: 8px; font-size: 11px; }
.help-btn { background: rgba(255,255,255,0.15); border: none; color: white; border-radius: 8px; padding: 2px 7px; font-weight: 900; cursor: pointer; }
.xp-bar { width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; }
.xp-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #00e676, #00b0ff, #ea80fc); transition: width 0.3s; }
.xp-sub { font-size: 10px; color: #9fa8da; text-align: right; margin-top: 2px; }
.balance-row { text-align: center; margin-top: 2px; }
.balance { font-size: 32px; font-weight: 900; color: #00e676; text-shadow: 0 0 18px rgba(0, 230, 118, 0.5); }
.stats-sub { font-size: 11px; color: #b2dfdb; margin-top: 2px; }
.event-banner { background: linear-gradient(90deg, #ff6d00, #ffab00); color: #1a0d00; text-align: center; font-size: 11px; font-weight: 900; padding: 5px; border-radius: 10px; margin-top: 6px; animation: pulse 1.2s infinite; }
.tab-content { flex: 1; display: none; flex-direction: column; overflow-y: auto; margin: 8px 0; }
.tab-content.active { display: flex; }
.stage-caption { text-align: center; font-size: 11px; font-weight: 700; color: #80d8ff; text-transform: uppercase; letter-spacing: 0.6px; }
.lab-stage { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; }
.orbit-ring { position: absolute; width: 225px; height: 225px; border-radius: 50%; border: 1px dashed rgba(124, 77, 255, 0.4); animation: spinOrbit 18s linear infinite; pointer-events: none; }
@keyframes spinOrbit { 100% { transform: rotate(360deg); } }
.flask-glow { width: 190px; height: 190px; border-radius: 50%; background: radial-gradient(circle, rgba(124,77,255,0.3) 0%, rgba(0,0,0,0) 70%); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.06s ease; }
.flask-glow:active { transform: scale(0.89); }
.flask-icon { font-size: 130px; line-height: 1; filter: drop-shadow(0 0 22px rgba(124, 77, 255, 0.7)); animation: floatObj 3s ease-in-out infinite; }
.flask-glow.ton618 { background: radial-gradient(circle, rgba(255, 145, 0, 0.55) 0%, rgba(124, 77, 255, 0.35) 45%, rgba(0,0,0,0) 72%); box-shadow: 0 0 45px rgba(255, 145, 0, 0.45); }
@keyframes floatObj { 0%, 100% { transform: translateY(0px) rotate(-2deg); } 50% { transform: translateY(-8px) rotate(2deg); } }
.energy-box { width: 100%; background: rgba(255,255,255,0.07); padding: 8px 12px; border-radius: 14px; }
.energy-header { display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; margin-bottom: 4px; }
.energy-bar { width: 100%; height: 8px; background: #041014; border-radius: 4px; overflow: hidden; }
.energy-fill { height: 100%; background: linear-gradient(90deg, #ffea00, #ff9100); width: 100%; transition: width 0.2s; }
.btn-row { display: flex; gap: 8px; margin-top: 8px; }
.boost-btn { flex: 2; padding: 11px; border: none; border-radius: 14px; background: linear-gradient(135deg, #00b0ff 0%, #00e676 100%); color: #041812; font-weight: 900; font-size: 12px; cursor: pointer; }
.event-btn { flex: 1; padding: 11px; border: none; border-radius: 14px; background: linear-gradient(135deg, #7c4dff 0%, #ea80fc 100%); color: #ffffff; font-weight: 900; font-size: 12px; cursor: pointer; }
.boost-btn.active-boost { background: linear-gradient(135deg, #ff9100 0%, #ffea00 100%); animation: pulse 1s infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.8; } }
.list-container { display: flex; flex-direction: column; gap: 8px; padding-bottom: 12px; }
.card-item { display: flex; justify-content: space-between; align-items: center; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); padding: 10px 12px; border-radius: 14px; cursor: pointer; }
.card-item:active { background: rgba(255, 255, 255, 0.14); }
.item-left { display: flex; align-items: center; gap: 10px; }
.item-emoji { font-size: 25px; }
.item-name { font-weight: 800; font-size: 13px; color: #ffffff; }
.item-desc { font-size: 11px; color: #80cbc4; }
.buy-badge { background: #00e676; color: #042014; font-weight: 900; font-size: 11px; padding: 7px 10px; border-radius: 10px; white-space: nowrap; }
.buy-badge.locked { background: rgba(255,255,255,0.12); color: #78909c; }
.buy-badge.done { background: #00b0ff; color: #041824; }
.riddle-card, .prestige-card, .daily-strip { background: rgba(30, 40, 70, 0.8); border: 1px solid rgba(124, 77, 255, 0.4); border-radius: 16px; padding: 12px; margin-bottom: 10px; }
.riddle-title, .prestige-title { font-weight: 900; font-size: 14px; color: #ea80fc; margin-bottom: 6px; }
.riddle-text, .prestige-desc { font-size: 12px; color: #e0f7fa; margin-bottom: 8px; line-height: 1.35; }
.riddle-input-row { display: flex; gap: 6px; }
.riddle-input-row input { flex: 1; padding: 8px 10px; border-radius: 10px; border: 1px solid #5c6bc0; background: #0d1326; color: white; font-size: 13px; user-select: text; }
.riddle-input-row button { padding: 8px 12px; border: none; border-radius: 10px; background: #00e676; color: #042014; font-weight: 900; cursor: pointer; }
.riddle-hint { font-size: 11px; color: #ffea00; margin-top: 6px; font-weight: 700; }
.prestige-btn { width: 100%; padding: 10px; border: none; border-radius: 12px; background: linear-gradient(90deg, #7c4dff, #ff4081); color: white; font-weight: 900; font-size: 13px; cursor: pointer; }
.prestige-btn.disabled { opacity: 0.4; }
.section-label { font-size: 12px; font-weight: 800; color: #b388ff; margin: 4px 0 8px; text-transform: uppercase; }
.nav-bar { display: flex; gap: 6px; background: rgba(10, 15, 30, 0.85); padding: 5px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); }
.nav-btn { flex: 1; padding: 9px 2px; border: none; border-radius: 12px; background: transparent; color: #9fa8da; font-weight: 800; font-size: 11px; cursor: pointer; }
.nav-btn.active { background: rgba(124, 77, 255, 0.35); color: #ffffff; }
.floating { position: absolute; font-weight: 900; color: #00e676; font-size: 22px; text-shadow: 0 2px 6px rgba(0,0,0,0.9); pointer-events: none; animation: floatUp 0.75s ease-out forwards; z-index: 20; }
@keyframes floatUp { 0% { opacity: 1; transform: translateY(0) scale(1); } 100% { opacity: 0; transform: translateY(-80px) scale(1.25); } }
.modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); z-index: 100; display: flex; align-items: center; justify-content: center; padding: 20px; }
.modal-box { background: #162038; border: 1px solid #7c4dff; border-radius: 18px; padding: 18px; max-width: 340px; }
.modal-box h3 { margin-top: 0; color: #00e676; }
.modal-box p { font-size: 12px; line-height: 1.4; color: #e0f7fa; margin: 8px 0; }
.close-modal-btn { width: 100%; margin-top: 12px; padding: 10px; border: none; border-radius: 12px; background: #00e676; color: #042014; font-weight: 900; cursor: pointer; }
    
