'use strict';
// ====================== BÜYÜK SAYILAR ======================
function bigFmt(a){const en=OPT.lang==='en';if(a>=1e15)return [(a/1e15).toFixed(1).replace('.',','),en?' Q':' Katrilyon'];if(a>=1e12)return [(a/1e12).toFixed(1).replace('.',','),en?' T':' Trilyon'];if(a>=1e9)return [(a/1e9).toFixed(1).replace('.',','),en?' B':' Mr'];if(a>=1e6)return [(a/1e6).toFixed(1).replace('.',','),' M'];return [Math.round(a).toLocaleString('tr-TR'),'']}
fmtN=function(x){const b=bigFmt(Math.abs(x));return (x<0?'-':'')+b[0]+b[1]};
const _fc8=fc;fc=function(n){const a=Math.abs(n);if(a<1e12)return _fc8(n);const b=bigFmt(a);return (n<0?'-':'')+b[0]+b[1]+' $'};
const CURN={TRY:['Türk lirası','₺'],USD:['Dolar','$'],EUR:['Euro','€'],GBP:['Sterlin','£'],AZN:['Manat','₼'],RUB:['Ruble','₽'],PLN:['Zloti','zł'],RON:['Ley','lei'],HUF:['Forint','Ft'],RSD:['Dinar','din'],CHF:['Frank','Fr'],GEL:['Lari','₾'],KZT:['Tenge','₸'],
 EGP:['Mısır poundu','E£'],NGN:['Naira','₦'],ZAR:['Rand','R'],KES:['Şilin','KSh'],MAD:['Dirhem','DH'],AED:['Dirhem','AED'],SAR:['Riyal','SR'],IRR:['Riyal','Rl'],INR:['Rupi','₹'],PKR:['Rupi','Rs'],SGD:['Dolar','S$'],CNY:['Yuan','¥'],HKD:['Dolar','HK$'],JPY:['Yen','¥'],KRW:['Won','₩'],
 THB:['Baht','฿'],IDR:['Rupiah','Rp'],PHP:['Peso','₱'],AUD:['Dolar','A$'],NZD:['Dolar','NZ$'],CAD:['Dolar','C$'],MXN:['Peso','Mex$'],BRL:['Real','R$'],ARS:['Peso','AR$'],CLP:['Peso','CL$'],PEN:['Sol','S/'],COP:['Peso','CO$'],MRK:['Mars kredisi','Ꝟ']};
const sym=code=>(CURN[code]||[code,code])[1];
const flm=(v,code)=>fmtN(v)+' '+sym(code);
const CCOL={TR:'#e30a17',DE:'#d4a017',US:'#3c3b6e',FR:'#0055a4',AE:'#00732f',GB:'#012169',AZ:'#00b5e2',ES:'#c60b1e',JP:'#bc002d',RU:'#0039a6',IT:'#009246',NL:'#ae1c28',CN:'#de2910',KR:'#003478',BR:'#009c3b',CA:'#d52b1e',AU:'#00843d',IN:'#ff9933',SA:'#006c35',GE:'#ff0000',KZ:'#00afca',EG:'#ce1126',MX:'#006847',CH:'#d52b1e',MR:'#c1440e'};
const ccol=cc=>CCOL[cc]||'#2a4f5c';
const kasaOf=code=>code==='USD'?S.usd:(S.fxw[code]||0);
function capOf(cc){const cs=CITIES.filter(c=>c.cc===cc);return cs.slice().sort((a,b)=>popOf(b.i)-popOf(a.i))[0]}
// ====================== BULUNDUĞUN ÜLKE, AÇILAN ÜLKELER ======================
const _mig8=mig;mig=function(){_mig8();if(!S.here)S.here='TR';if(!S.unl){S.unl={TR:1};Object.keys(S.hubs).forEach(h=>{S.unl[C(+h).cc]=1})}if(!S.vis)S.vis={TR:1};if(!S.opp)S.opp={};if(!S.disc)S.disc={}};
const _ng8=newGame;newGame=function(...a){_ng8(...a);if(S.usd>0){S.fxw.TRY=(S.fxw.TRY||0)+S.usd*rate('TRY');S.usd=0}save()};
const _mc8=moveCash;moveCash=function(d){if(!ACUR&&S.here&&CTRY[S.here]&&CTRY[S.here][2]!=='USD'){ACUR=CTRY[S.here][2];try{_mc8(d)}finally{ACUR=null}}else _mc8(d)};
const unlCost=cc=>Math.round(5e5*Math.pow(1.6,Math.max(0,Object.keys(S.unl).length-1))*(.5+.5*incF(cc))/1000)*1000;
const _bh8=buyHub;buyHub=function(i){const cc=C(i).cc;if(!S.unl[cc]&&cc!=='MR')return toast('🔒 Önce '+CTRY[cc][0]+' pazarını aç (Ülkeler ekranı)');const had=!!S.hubs[i];_bh8(i);if(!had&&S.hubs[i]&&S.disc[cc]>S.day){S.cash+=C(i).cost*.4;delete S.disc[cc];toast('🎁 Fırsat indirimi: %40 geri alındı')}};
function unlock(cc){const c=unlCost(cc);if(S.cash<c)return toast('Yetersiz bakiye');capex(c);S.unl[cc]=1;log('🌍 '+CTRY[cc][1]+' '+CTRY[cc][0]+' pazarı açıldı!','a');addTL('🌍 '+CTRY[cc][0]+' pazarı açıldı');sfx('ach');ctryModal()}
function travel(cc){if(cc===S.here)return;if(!S.unl[cc])return;const jet=S.life&&S.life.it.includes('jet'),fee=jet?0:2000*cpi();if(fee)spend(fee);S.here=cc;S.vis[cc]=1;topCache='';sfx('buy');
 toast((jet?'🛩️ Özel jetinle ':'✈️ ')+CTRY[cc][0]+'\'ya geçtin'+(fee?' (bilet '+fc(fee)+')':''));const o=S.opp[cc];if(o&&o.u>S.day){oppDlg(cc);return}ctryModal()}
// ====================== FIRSATLAR ======================
const OPPT={vip:['Acil VIP sevkiyat','📦','Yüksek ödemeli acil iş seni bekliyor'],grant:['Yatırım teşviki','💰','Hükümet yatırım hibesi veriyor'],disc:['Şube indirimi','🏢','Bir sonraki şuben %40 indirimli'],
 talent:['Yetenekli şoför','🎖️','4 yıldızlı bir şoför iş arıyor'],car:['Fırsat araç','🚗','İlanda değerinin altında bir araç var'],biz:['Ünlü müşteri','🌟','Bir ünlü işletmeni ziyaret etmek istiyor']};
function oppDaily(){for(const cc in S.unl){const o=S.opp[cc];if(o&&o.u<=S.day)delete S.opp[cc];if(!S.opp[cc]&&R()<.12){const ks=Object.keys(OPPT).filter(k=>k!=='biz'||S.biz.some(b=>C(b.c).cc===cc)).filter(k=>k!=='car'||S.gal&&S.gal.on);S.opp[cc]={k:pick(ks),u:S.day+3}}}}
const _d8=daily;daily=function(){_d8();oppDaily()};
function oppDlg(cc){const o=S.opp[cc],t=OPPT[o.k];openM(t[1]+' '+CTRY[cc][1]+' '+t[0],`<div>${t[2]}. Fırsat ${o.u-S.day} gün sonra kaybolacak.</div><span class="btn g" onclick="oppTake('${cc}')">✅ Fırsatı değerlendir</span><span class="btn s" onclick="ctryModal()">Sonra</span>`)}
function oppTake(cc){const o=S.opp[cc];if(!o)return;delete S.opp[cc];const cur=CTRY[cc][2],lv=level(),hubs=Object.keys(S.hubs).map(Number).filter(h=>C(h).cc===cc);
 if(o.k==='vip'){const o2=hubs.length?pick(hubs):capOf(cc).i;let ok=0;for(let t=0;t<25&&!ok;t++){const d=ri(0,N-1),cat=feas('truck',o2,d)?'truck':'plane';if(d!==o2&&feas(cat,o2,d)&&dist(o2,d,cat)<8000){pushCon(o2,d,cat,Math.round(CATS[cat].cap[Math.min(5,Math.floor(lv/3))]*.6),pickCargo(true),1.6,{vip:1});ok=1}}toast('📦 VIP iş Sözleşmeler ekranında')}
 if(o.k==='grant'){const p=ACUR;ACUR=cur;earn(20e3*lv*lv);ACUR=p;toast('💰 Hibe kasana yattı')}
 if(o.k==='disc'){S.disc[cc]=S.day+15;toast('🏢 15 gün içinde açacağın şube %40 indirimli')}
 if(o.k==='talent'){S.cand.unshift(newCrew(4));toast('🎖️ Aday Personel ekranında')}
 if(o.k==='car'&&S.gal&&S.gal.on){const c=galNewCar(true);c.price=Math.round(c.val*.6);S.gal.mk.unshift(c);toast('🚗 Fırsat araç galeri ilanlarında')}
 if(o.k==='biz'){const bs=S.biz.filter(b=>C(b.c).cc===cc);if(bs.length){const b=pick(bs);b.sat=cl(b.sat+12,0,100);const p=ACUR;ACUR=cur;earn(BIZ[b.k][2]*.02);ACUR=p;toast('🌟 '+BIZ[b.k][0]+' gündem oldu!')}}
 sfx('ach');ctryModal()}
// ====================== ÜLKELER PENCERESİ ======================
let CTAB='list',FXO={from:'TR',to:'DE',pct:.25,pick:null};
function distBar(){const rows=Object.keys(CTRY).filter(cc=>S.unl[cc]).map(cc=>{const code=CTRY[cc][2];return [cc,code]});const seen={},items=[];rows.forEach(([cc,code])=>{if(seen[code])return;seen[code]=1;const v=Math.max(0,kasaOf(code)/rate(code));items.push([cc,v])});
 const tot=items.reduce((s,x)=>s+x[1],0)||1;items.sort((a,b)=>b[1]-a[1]);return {bar:items.map(([cc,v])=>`<span style="flex:${Math.max(.002,v/tot)};background:${ccol(cc)}"></span>`).join(''),lbl:items.slice(0,6).map(([cc,v])=>'%'+Math.round(v/tot*100)+' '+cc).join(' · ')}}
function skyline(){return `<svg viewBox="0 0 200 60" preserveAspectRatio="none" style="position:absolute;right:0;bottom:0;width:70%;height:60%;opacity:.18"><path d="M0 60V40h12V25h10v15h8V10h14v50h6V30h12v30h8V18h10v42h6V35h14v25h8V5h12v55h10V28h14v32h12V20h12v40Z" fill="#fff"/></svg>`}
function ctryCard(cc){const c=CTRY[cc],code=c[2],cap=capOf(cc),n=CITIES.filter(x=>x.cc===cc).length,here=S.here===cc,unl=S.unl[cc],o=S.opp[cc]&&S.opp[cc].u>S.day,nw=unl&&!S.vis[cc];
 return `<div class="ccard" style="background:linear-gradient(160deg,${ccol(cc)}55,#173843 65%);${here?'border:2px solid var(--ac)':''}">${skyline()}
 <div class="row" style="position:relative"><span style="font-size:34px;line-height:1">${c[1]}</span>${o?'<span class="odot"></span>':''}<span style="flex:1"></span>${nw?'<span class="tag r" style="background:#e05d5d;color:#fff;border:none">YENİ</span>':''}</div>
 <b style="font-size:19px;position:relative" onclick="ctryDlg('${cc}')">${c[0]}</b><span class="mu" style="font-size:11px;position:relative">${sym(code)} ${(CURN[code]||[code])[0]} · ${cap?cap.n:''} · ${n} şehir</span>
 ${unl?`<div class="row" style="position:relative;margin-top:2px"><span class="tag ${here?'a':'b'}">${here?'BURADASIN':'AÇIK'}</span><b style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Kasa ${flm(kasaOf(code),code)}</b></div>${o?'<span class="gd" style="font-size:11px;position:relative">• Bir fırsat seni bekliyor</span>':'<span style="font-size:11px">&nbsp;</span>'}
 ${here?'<span class="btn s" style="position:relative;border-color:var(--ac)">✓ Şu an buradasın</span>':`<span class="btn" style="position:relative" onclick="travel('${cc}')">Geç →</span>`}`
 :`<span class="btn" style="position:relative;margin-top:auto" onclick="unlock('${cc}')">🔓 ${flm(unlCost(cc)*rate(CTRY[S.here][2]),CTRY[S.here][2])}</span>`}</div>`}
function ctryModal(tab){if(tab)CTAB=tab;const all=Object.keys(CTRY).filter(k=>k!=='MR'||S.mega.space),unl=all.filter(k=>S.unl[k]),nw=unl.filter(k=>!S.vis[k]).length,db=distBar();
 const order=all.slice().sort((a,b)=>(b===S.here)-(a===S.here)||(!!S.unl[b])-(!!S.unl[a])||(S.unl[a]?0:unlCost(a)-unlCost(b)));
 const head=`<div class="row" style="gap:12px;align-items:center"><div style="width:46px;height:46px;border-radius:50%;background:#2563eb;display:flex;align-items:center;justify-content:center;font-size:22px">🌍</div><div><div class="lbl" style="color:var(--ac)">${unl.length} ÜLKE · ${nw} YENİ</div><b style="font-size:22px">Ülkeler</b></div>
 <div style="flex:1;min-width:120px"><div style="display:flex;height:12px;border-radius:7px;overflow:hidden;background:#0b1d24">${db.bar}</div><div class="mu" style="font-size:11px;text-align:center;margin-top:3px">${db.lbl}</div></div>
 <span class="btn s" style="border-color:var(--ac)" onclick="ctryModal('${CTAB==='list'?'fx':'list'}')">${CTAB==='list'?'💱 Döviz ofisi':'‹ Ülkeler'}</span></div>`;
 openM('🌍 Ülkeler',head+(CTAB==='list'?`<div class="cgrid">${order.map(ctryCard).join('')}</div>`:fxOffice()));document.getElementById('mbox').classList.add('wide')}
const _cm8=closeM;closeM=function(){document.getElementById('mbox').classList.remove('wide');_cm8()};
function fxOffice(){const f=FXO;if(!S.unl[f.from])f.from=S.here;if(!S.unl[f.to]||f.to===f.from)f.to=Object.keys(S.unl).find(k=>k!==f.from&&CTRY[k][2]!==CTRY[f.from][2])||f.from;
 const a=CTRY[f.from],b=CTRY[f.to],ka=Math.max(0,kasaOf(a[2])),amt=ka*f.pct,recv=a[2]===b[2]?amt:amt/rate(a[2])*rate(b[2])*(1-FXF),r1=rate(a[2])/rate(b[2]);
 if(f.pick)return `<div class="card" style="margin-top:8px;border-color:#7a6020"><div class="row"><span class="lbl" style="color:var(--ac);flex:1">${f.pick==='to'?'ALICI':'GÖNDEREN'} ÜLKEYİ SEÇ</span><span class="ib" onclick="FXO.pick=null;ctryModal()">✕</span></div><div class="cgrid">${Object.keys(S.unl).map(cc=>`<div class="ccard" style="min-height:auto;background:linear-gradient(160deg,${ccol(cc)}44,#173843 70%);${(f.pick==='to'?f.to:f.from)===cc?'border:2px solid var(--gd)':''}" onclick="FXO['${f.pick}']='${cc}';FXO.pick=null;ctryModal()"><div class="row"><span style="font-size:28px">${CTRY[cc][1]}</span><b style="flex:1">${CTRY[cc][0]}</b><b class="gd">${sym(CTRY[cc][2])}</b></div><span class="mu">Kasa ${flm(kasaOf(CTRY[cc][2]),CTRY[cc][2])}</span></div>`).join('')}</div></div>`;
 return `<div class="card" style="margin-top:8px"><div class="row"><span class="lbl" style="color:var(--ac);flex:1">DÖVİZ OFİSİ</span><b class="gd">1 ${sym(b[2])} = ${r1<.01?r1.toExponential(2):r1.toLocaleString('tr-TR',{maximumFractionDigits:r1<10?3:2})} ${sym(a[2])}</b><span class="mu" style="font-size:11px">${S.realfx?'Gerçek kur '+S.realfx:'Gün '+(S.day+1)}</span></div>
 <div class="row" style="align-items:stretch;margin-top:8px;flex-wrap:wrap"><div class="li" style="flex:1;min-width:200px;flex-direction:column;align-items:flex-start"><span class="mu" style="font-size:11px">${a[1]} GÖNDER · ${a[0]} kasası ${flm(ka,a[2])}</span><div class="row" style="width:100%"><b id="fxa" style="font-size:20px;flex:1;overflow:hidden;text-overflow:ellipsis">${fmtN(amt)} ${sym(a[2])}</b><span class="gd" onclick="FXO.pick='from';ctryModal()">Ülke seç ▾</span></div></div>
 <span class="ib" style="width:52px;height:52px;align-self:center;border-color:var(--ac);font-size:22px" onclick="const t=FXO.from;FXO.from=FXO.to;FXO.to=t;ctryModal()">⇄</span>
 <div class="li" style="flex:1;min-width:200px;flex-direction:column;align-items:flex-start;border-color:#7a6020"><span class="mu" style="font-size:11px">${b[1]} ALINAN · ${b[0]} kasası ${flm(kasaOf(b[2]),b[2])}</span><div class="row" style="width:100%"><b id="fxb" class="gd" style="font-size:20px;flex:1;overflow:hidden;text-overflow:ellipsis">${fmtN(recv)} ${sym(b[2])}</b><span class="gd" onclick="FXO.pick='to';ctryModal()">Ülke seç ▾</span></div></div>
 <span class="btn" style="align-self:center;padding:14px 26px;font-size:17px" onclick="fxGo()">Aktar</span></div>
 <div class="row" style="margin-top:10px;flex-wrap:wrap">${[.1,.25,.5,.75,1].map(p=>`<span class="btn sm ${Math.abs(f.pct-p)<.001?'':'s'}" style="padding:8px 16px" onclick="FXO.pct=${p};ctryModal()">%${p*100}</span>`).join('')}<input type="range" min="0" max="100" value="${Math.round(f.pct*100)}" style="flex:1;min-width:140px;accent-color:#f4bf45" oninput="FXO.pct=this.value/100;fxLive()"></div>
 <div class="mu" style="font-size:11px;margin-top:4px">Farklı para birimleri arasında %${FXF*100} makas uygulanır.</div></div>`}
function fxLive(){const f=FXO,a=CTRY[f.from][2],b=CTRY[f.to][2],amt=Math.max(0,kasaOf(a))*f.pct,recv=a===b?amt:amt/rate(a)*rate(b)*(1-FXF);const ea=document.getElementById('fxa'),eb=document.getElementById('fxb');if(ea)ea.textContent=fmtN(amt)+' '+sym(a);if(eb)eb.textContent=fmtN(recv)+' '+sym(b)}
function fxGo(){const f=FXO,a=CTRY[f.from][2],b=CTRY[f.to][2];if(a===b)return toast('Aynı para birimi');const amt=Math.max(0,kasaOf(a))*f.pct;if(amt<=0)return toast('Kasa boş');const usd=amt/rate(a),recv=usd*(1-FXF)*rate(b);
 if(a==='USD')S.usd-=amt;else S.fxw[a]-=amt;if(b==='USD')S.usd+=recv;else S.fxw[b]=(S.fxw[b]||0)+recv;S.tot.fxfee=(S.tot.fxfee||0)+usd*FXF;sfx('cash');toast('💱 '+fmtN(amt)+' '+sym(a)+' → '+fmtN(recv)+' '+sym(b));ctryModal()}
// üst bar: bulunduğun ülkenin kasası
const _top8=drawTop;drawTop=function(){_top8();const p=document.querySelector('#top .pill');if(!p||!S)return;const code=CTRY[S.here][2],h=`${CTRY[S.here][1]} ${flm(kasaOf(code),code)}`;if(p.dataset.h!==h){p.dataset.h=h;p.innerHTML=h;p.title=tx('Toplam')+' '+fc(S.cash)}p.onclick=()=>ctryModal('list');p.style.cursor='pointer'};
// menüye ülkeler
NAV.splice(1,0,['ctry','🌍','Ülkeler']);
SCR.ctry=()=>{setTimeout(()=>ctryModal('list'),0);return `<div class="empty">🌍 Ülkeler penceresi açılıyor…<br><br><span class="btn" onclick="ctryModal('list')">Ülkeleri aç</span></div>`};
const _drn8=drawNav;drawNav=function(){_drn8();const n=Object.values(S&&S.opp||{}).filter(o=>o.u>S.day).length,el=[...document.querySelectorAll('#nav .nb')].find(e=>e.getAttribute('onclick')==="go('ctry')");if(el&&n&&!el.querySelector('.dot'))el.insertAdjacentHTML('beforeend',`<span class="dot">${n}</span>`)};
