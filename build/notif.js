const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:96,height:96}});
await p.setContent(`<body style="margin:0;background:transparent"><svg width="96" height="96" viewBox="0 0 64 64"><rect x="4" y="16" width="34" height="24" rx="2" fill="#fff"/><path d="M40 24h11l9 10v8H40z" fill="#fff"/><rect x="4" y="40" width="56" height="4" fill="#fff"/><circle cx="14" cy="47" r="6" fill="#fff"/><circle cx="50" cy="47" r="6" fill="#fff"/></svg></body>`);
await p.screenshot({path:'notif.png',omitBackground:true});await b.close()})();
