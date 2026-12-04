const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:192,height:192}});
await p.setContent(`<body style="margin:0;background:transparent"><div style="width:192px;height:192px;border-radius:44px;background:linear-gradient(145deg,#1d4a55,#0c1a21);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:sans-serif;box-sizing:border-box;border:6px solid #f4bf45">
<div style="font-size:64px;line-height:70px">🚛</div><div style="font-size:40px;line-height:44px">✈️🚢</div><div style="color:#f4bf45;font-weight:900;font-size:22px;letter-spacing:2px">LOJİSTİK</div></div></body>`);
await p.screenshot({path:'icon.png',omitBackground:true});await b.close()})();
