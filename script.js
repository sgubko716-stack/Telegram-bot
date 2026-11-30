<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>TapLab: Путь к TON 618</title>
<script src="https://telegram.org"></script>
<style>
*{box-sizing:border-box;user-select:none;-webkit-tap-highlight-color:transparent}
body{margin:0;padding:10px;font-family:system-ui,-apple-system,sans-serif;background:radial-gradient(circle at top,#1a264f,#080c1a);color:#fff;height:100vh;display:flex;flex-direction:column;overflow:hidden}
.top{background:rgba(25,35,60,.8);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:10px;margin-bottom:8px}
.r-row{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:700;margin-bottom:6px}
.badge{background:rgba(0,176,255,.25);color:#40c4ff;padding:2px 8px;border-radius:8px;font-size:11px}
.h-btn{background:rgba(255,255,255,.15);border:none;color:#fff;width:22px;height:22px;border-radius:50%;font-weight:700;cursor:pointer}
.bar{width:100%;height:6px;background:rgba(255,255,255,.1);border-radius:4px;overflow:hidden}
.fill{height:100%;width:0%;background:linear-gradient(90deg,#00b0ff,#00e676);transition:width .2s}
.bal{text-align:center;font-size:32px;font-weight:900;margin-top:6px;text-shadow:0 0 15px rgba(0,230,118,.4)}
.sub{text-align:center;font-size:11px;color:#80cbc4;margin-top:2px}
.ev{background:linear-gradient(90deg,#ff6d00,#ffab00);color:#000;text-align:center;font-size:12px;font-weight:800;padding:5px;border-radius:8px;margin-bottom:8px;animation:pulse 1s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.75}}
.hide{display:none!important}
.tab{flex:1;display:none;flex-direction:column;overflow:hidden}
.tab.act{display:flex}
.cap{text-align:center;font-size:11px;color:#b0bec5;margin-bottom:4px}
.stage{flex:1;display:flex;align-items:center;justify-content:center;position:relative}
.glow{width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(0,230,118,.25),transparent 70%);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .08s}
.glow:active{transform:scale(.88)}
.obj{font-size:125px;line-height:1;filter:drop-shadow(0 0 20px rgba(0,176,255,.5));animation:flt 3s ease-in-out infinite}
@keyframes flt{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.ebox{background:rgba(255,255,255,.07);padding:10px;border-radius:12px;margin-bottom:8px}
.ehd{display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:5px}
.efill{height:100%;background:linear-gradient(90deg,#ffab00,#00e676);transition:width .2s}
.brow{display:flex;gap:8px;margin-top:8px}
.b-ad{flex:2;padding:11px;border:none;border-radius:10px;background:linear-gradient(90deg,#7c4dff,#00b0ff);color:#fff;font-weight:800;font-size:12px;cursor:pointer}
.b-ev{flex:1;padding:11px;border:none;border-radius:10px;background:rgba(255,171,0,.2);border:1px solid #ffab00;color:#ffd740;font-weight:800;font-size:12px;cursor:pointer}
.list{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:7px;padding-right:2px}
.card{display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08);padding:10px;border-radius:12px}
.il{display:flex;align-items:center;gap:10px}
.em{font-size:26px}
.nm{font-weight:800;font-size:13px}
.ds{font-size:11px;color:#80cbc4;margin-top:2px}
.buy{background:#00e676;color:#042014;border:none;padding:8px 12px;border-radius:9px;font-weight:800;font-size:12px;cursor:pointer;min-width:78px;text-align:center}
.buy.lk{background:rgba(255,255,255,.12);color:#78909c}
.buy.dn{background:#00b0ff;color:#041824}
.box{background:rgba(30,40,70,.85);border:1px solid rgba(255,255,255,.1);padding:12px;border-radius:12px;margin-bottom:8px}
.r-in{display:flex;gap:6px;margin-top:8px}
.r-in input{flex:1;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.3);color:#fff;font-size:13px;outline:none}
.r-in button{padding:8px 12px;border:none;border-radius:8px;background:#00e676;color:#042014;font-weight:800;cursor:pointer}
.nav{display:flex;gap:6px;background:rgba(15,22,42,.95);padding:6px;border-radius:14px;margin-top:6px;border:1px solid rgba(255,255,255,.08)}
.nb{flex:1;padding:9px 2px;border:none;border-radius:10px;background:transparent;color:#90a4ae;font-weight:700;font-size:11px;cursor:pointer}
.nb.act{background:rgba(124,77,255,.35);color:#fff}
.flt{position:absolute;font-weight:900;color:#00e676;pointer-events:none;font-size:18px;animation:up .8s ease-out forwards}
@keyframes up{0%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-55px)}}
.mod{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px}
.mbox{background:#162038;border:1px solid rgba(255,255,255,.15);border-radius:16px;padding:16px;max-width:340px;width:100%;font-size:13px;line-height:1.45}
.comet{position:fixed;font-size:38px;z-index:50;cursor:pointer;animation:cfly 7s linear forwards}
@keyframes cfly{0%{top:15%;left:-45px;transform:rotate(0deg)}100%{top:65%;left:110%;transform:rotate(45deg)}}
.sec-t{font-size:11px;font-weight:800;color:#ffab00;text-transform:uppercase;letter-spacing:.5px;margin:4px 0 6px}
</style>
</head>
  
