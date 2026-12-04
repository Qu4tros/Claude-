'use strict';
// ====================== ORTAK ======================
const CINC={US:1.6,GB:1.4,DE:1.4,NL:1.4,FR:1.3,BE:1.3,AT:1.4,CH:1.9,IT:1.1,ES:1.1,GR:.8,PL:.8,RO:.65,HU:.7,RS:.5,TR:.6,AZ:.45,GE:.4,RU:.6,KZ:.5,EG:.3,NG:.25,ZA:.5,KE:.25,MA:.35,AE:1.4,SA:1.1,IR:.35,
 IN:.3,PK:.2,SG:1.6,CN:.7,HK:1.4,JP:1.2,KR:1.1,TH:.5,ID:.4,PH:.35,AU:1.5,NZ:1.3,CA:1.4,MX:.6,PA:.7,BR:.55,AR:.5,CL:.7,PE:.45,CO:.45,MR:3};
const incF=cc=>CINC[cc]||.8;
const ctyScale=i=>Math.pow(Math.max(.2,popOf(i))/5,.3);
function myCountries(){return [...new Set(Object.keys(S.hubs).map(h=>C(+h).cc))].filter(c=>c!=='MR')}
function ctryPop(cc){return CITIES.filter(c=>c.cc===cc).reduce((s,c)=>s+popOf(c.i),0)}
function taxed(i,g){if(g<=0){spend(-g);return g}const n=settle(g,i,i).net;earn(n);return n}

// ====================== İŞLETMELER ======================
// tür:[ad, ikon, maliyet $, kâr marjı, personel, ort. sepet $]
const BIZ={cafe:['Kafe','☕',150e3,.55,6,4],rest:['Restoran','🍽️',350e3,.45,12,18],market:['Süpermarket','🛒',600e3,.22,20,25],store:['Mağaza (giyim & elektronik)','🛍️',900e3,.35,15,60],
 pharm:['Eczane','💊',250e3,.3,4,15],gas:['Benzin istasyonu','⛽',1.2e6,.12,8,45],cinema:['Sinema','🎬',2e6,.5,15,9],hotel:['Otel','🏨',8e6,.4,60,120],hosp:['Özel hastane','🏥',25e6,.35,300,250]};
function bizCost(k,i){return Math.round(BIZ[k][2]*(.5+.5*incF(C(i).cc))*ctyScale(i)/1000)*1000}
function bizCalc(b){const t=BIZ[b.k],i=b.c,cc=C(i).cc,base=bizCost(b.k,i),m=t[3]+(b.boost||0);
 const same=S.biz.filter(x=>x.k===b.k&&x.c===i).length,comp=1/(1+.25*Math.max(0,same-1));
 const dem=cl(1.5-.5*b.p,.2,1.2)*(1+.1*b.q)*(.6+b.sat/250)*ECO[S.eco.i][1]*(holiday()?holiday()[4]:1)*comp*(S.pol.min&&cc==='TR'?1.03:1);
 const rev=base*.0035/t[3]*Math.pow(b.lvl,.85)*b.p*dem*cpi(),fix=base*.0006*Math.pow(b.lvl,.7)*cpi();return {rev,prof:rev*m-fix,cust:Math.round(rev/(t[5]*incF(cc)*b.p)),staff:Math.round(t[4]*Math.pow(b.lvl,.8))}}
function bizDaily(){S.biz.forEach(b=>{const t=BIZ[b.k];b.boost=0;const w=S.wh[b.c];
 if(w&&(b.k==='market'||b.k==='rest')){const k=[0,9,4].find(x=>(w.st[x]||0)>=2);if(k!==undefined){w.st[k]-=2;b.boost=.05}}
 if(w&&b.k==='store'&&(w.st[7]||0)>=.2){w.st[7]-=.2;b.boost=.05}
 const r=bizCalc(b),n=taxed(b.c,r.prof);b.h.push(Math.round(n));if(b.h.length>30)b.h.shift();b.tot=(b.tot||0)+n;S.tot.biz=(S.tot.biz||0)+n;S.rcat.biz=(S.rcat.biz||0)+n;
 const tg=50+b.q*12-(b.p-1)*60+(b.lvl-1)*3;b.sat=cl(b.sat+(tg-b.sat)*.05,0,100);
 if(R()<.002){const e=pick([['Sağlık denetimi cezası',-t[2]*.01*fineMul()],['Hırsızlık',-t[2]*.008*secMul()],['Sosyal medyada övgü yağdı',0,10],['Ekipman arızası',-t[2]*.006],['Ünlü bir müşteri geldi',0,6]]);
  if(e[1])spend(-e[1]);if(e[2])b.sat=cl(b.sat+e[2],0,100);log(t[1]+' '+C(b.c).n+' '+t[0]+': '+e[0]+(e[1]?' '+fc(e[1]):''),e[1]?'r':'a')}});
 // franchise telif geliri
 for(const k in S.fran){const f=S.fran[k];if(!f.n)continue;const g=BIZ[k][2]*.0035*.05*f.n*cpi();earn(g);S.tot.fran=(S.tot.fran||0)+g;if(R()<.0005*f.n){S.rep=cl(S.rep-3,0,100);log('🏷️ Bir '+BIZ[k][0]+' franchise\'ında skandal! İtibar -3','r')}}}
function openBiz(k,i){const c=bizCost(k,i);if(S.cash<c)return toast('Yetersiz bakiye');capex(c);S.biz.push({id:S.seq++,k,c:i,lvl:1,q:0,p:1,sat:60,h:[],d:S.day,inv:c});log(BIZ[k][1]+' '+C(i).n+' '+BIZ[k][0]+' açıldı!','a');sfx('buy');checkAch();closeM();render()}
function upBiz(id,w){const b=S.biz.find(x=>x.id===id),base=bizCost(b.k,b.c);if(w==='lvl'){const c=base*.8*b.lvl;if(b.lvl>=5||S.cash<c)return;capex(c);b.lvl++;b.inv+=c}
 else if(w==='q'){const c=base*.3*(b.q+1);if(b.q>=3||S.cash<c)return;capex(c);b.q++;b.inv+=c}sfx('buy');bizDlg(id)}
function sellBiz(id){const b=S.biz.find(x=>x.id===id);S.cash+=b.inv*.6;S.biz=S.biz.filter(x=>x!==b);closeM();render()}
function bizDlg(id){const b=S.biz.find(x=>x.id===id);if(!b)return;const t=BIZ[b.k],r=bizCalc(b),base=bizCost(b.k,b.c),cc=C(b.c).cc,h=b.h.slice(-30),mx=Math.max(1,...h.map(Math.abs));
 openM(t[1]+' '+t[0]+' — '+C(b.c).n,`<div class="st"><div>Seviye<b>${b.lvl}/5</b></div><div>Kalite<b>${'★'.repeat(b.q)}${'☆'.repeat(3-b.q)}</b></div><div>Memnuniyet<b>${Math.round(b.sat)}</b></div>
 <div>Günlük müşteri<b>${fn(r.cust)}</b></div><div>Günlük ciro<b>${fc(r.rev)}</b></div><div>Günlük kâr<b class="${r.prof>=0?'up':'dn'}">${fc(r.prof)}</b></div><div>Personel<b>${r.staff} kişi</b></div><div>Toplam kâr<b>${fc(b.tot||0)}</b></div><div>Yerel ciro<b>${fl(r.rev,curOf(b.c))}</b></div></div>
 <svg viewBox="0 0 300 50" style="width:100%;height:50px">${h.map((v,k)=>`<rect x="${k*10}" y="${v>=0?25-v/mx*24:25}" width="8" height="${Math.abs(v)/mx*24}" fill="${v>=0?'#35d39a':'#ff6b5b'}"/>`).join('')}</svg>
 <div class="row"><span class="mu" style="width:90px">Fiyat</span>${[.8,.9,1,1.1,1.2,1.35].map(p=>`<span class="btn sm ${b.p===p?'':'s'}" onclick="S.biz.find(x=>x.id===${id}).p=${p};bizDlg(${id})">%${Math.round(p*100)}</span>`).join('')}</div>
 <div class="row" style="flex-wrap:wrap">${b.lvl<5?`<span class="btn ${S.cash<base*.8*b.lvl?'dis':''}" onclick="upBiz(${id},'lvl')">⬆️ Büyüt ${fc(base*.8*b.lvl)}</span>`:''}${b.q<3?`<span class="btn s ${S.cash<base*.3*(b.q+1)?'dis':''}" onclick="upBiz(${id},'q')">✨ Kaliteyi artır ${fc(base*.3*(b.q+1))}</span>`:''}<span class="btn r" onclick="sellBiz(${id})">Sat (${fc(b.inv*.6)})</span></div>
 <div class="mu" style="font-size:11px">${b.k==='gas'?'Kendi filon bu ülkede %1 daha ucuz yakıt alır (en fazla %10). ':''}${b.k==='market'||b.k==='rest'?'Şehirdeki deponda buğday/zeytinyağı/kahve varsa kullanır, kâr +%5. ':''}${b.k==='hosp'?'Yaralı ekiplerin iki kat hızlı iyileşir, itibar +. ':''}Vergi: ${ctry(b.c)[0]} %${((ctry(b.c)[7]+(S.taxAdj[cc]||0))*100).toFixed(0)}</div>`)}
function bizNewDlg(k){const hs=Object.keys(S.hubs).map(Number).filter(h=>h!==MARS);
 openM(BIZ[k][1]+' '+BIZ[k][0]+' aç',`<div class="mu">Şube olan şehirlerde işletme açabilirsin. Kâr; nüfus, ülkenin gelir düzeyi, fiyatın, kalite ve memnuniyete bağlı.</div>`+hs.map(h=>{const c=bizCost(k,h),est=bizCalc({k,c:h,lvl:1,q:0,p:1,sat:60});
 return `<div class="li"><div class="f"><b>${flg(h)} ${C(h).n}</b><span>👥 ${popOf(h).toFixed(1)} M · tahmini kâr ${fc(est.prof)}/gün · ${fl(c,curOf(h))}</span></div><span class="btn sm ${S.cash<c?'dis':''}" onclick="openBiz('${k}',${h})">${fc(c)}</span></div>`}).join(''))}

// ====================== GSM ŞİRKETİ ======================
const GSMR=['Mavitel','Kuzeyfon','Atlasnet'];
const gsmLic=cc=>Math.round(50e6*Math.sqrt(ctryPop(cc)/10)*(.5+.5*incF(cc))/1e5)*1e5;
const towerCost=cc=>Math.round(1.2e6*(.5+.5*incF(cc)));
function gsmCalc(cc){const g=S.gsm[cc];let cov=0,pop=0;CITIES.filter(c=>c.cc===cc).forEach(c=>{const p=popOf(c.i)*1e6,t=g.tw[c.i]||0;cov+=Math.min(1,t*1e6/p)*p;pop+=p});
 const share=cl(.25*(1.3-.6*(g.p-1))*(.7+S.rep/200)*(g.sat/70)*(g.g5?1.15:1),.02,.35),arpu=5*incF(cc)*g.p*(g.g5?1.3:1)*cpi();return {cov:pop?cov/pop:0,tgt:cov*share,arpu,share}}
function gsmDaily(){for(const cc in S.gsm){const g=S.gsm[cc],r=gsmCalc(cc);g.subs+=(r.tgt-g.subs)*.03;const tw=Object.values(g.tw).reduce((a,b)=>a+b,0);
 const rev=g.subs*r.arpu/30,cost=tw*15e3*incF(cc)/30*cpi()+rev*.03;const n=taxed(CITIES.find(c=>c.cc===cc).i,rev-cost);g.tot=(g.tot||0)+n;S.tot.gsm=(S.tot.gsm||0)+n;S.rcat.gsm=(S.rcat.gsm||0)+n;
 g.sat=cl(g.sat+(70-g.sat)*.03,0,100);if(R()<.003){g.sat=cl(g.sat-15,0,100);log('📵 '+g.b+' ('+CTRY[cc][0]+') şebekesinde büyük kesinti! Memnuniyet düştü.','r')}}}
function gsmBuy(cc){const c=gsmLic(cc);if(S.cash<c)return toast('Yetersiz bakiye');capex(c);S.gsm[cc]={b:(S.name.split(' ')[0]||'Loji')+'Cell',tw:{},subs:0,p:1,sat:70,g5:0,inv:c};log('📱 '+CTRY[cc][1]+' '+CTRY[cc][0]+' GSM lisansı alındı!','a');addTL('📱 '+CTRY[cc][0]+' GSM operatörü kuruldu');sfx('ach');render()}
function gsmTower(cc,i,n){const c=towerCost(cc)*n;if(S.cash<c)return toast('Yetersiz bakiye');capex(c);const g=S.gsm[cc];g.tw[i]=(g.tw[i]||0)+n;g.inv+=c;gsmDlg(cc)}
function gsmDlg(cc){const g=S.gsm[cc],r=gsmCalc(cc),tc=towerCost(cc);
 openM('📱 '+g.b+' — '+CTRY[cc][1]+' '+CTRY[cc][0],`<div class="st"><div>Abone<b>${fn(g.subs)}</b></div><div>Kapsama<b>%${Math.round(r.cov*100)}</b></div><div>Pazar payı hedefi<b>%${Math.round(r.share*100)}</b></div><div>ARPU<b>${fc(r.arpu)}/ay</b></div><div>Memnuniyet<b>${Math.round(g.sat)}</b></div><div>Toplam kâr<b>${fc(g.tot||0)}</b></div></div>
 <div class="mu">Rakipler: ${GSMR.join(', ')}. Baz istasyonu başına ~1 milyon kişi kapsanır.</div>
 <div class="row"><span class="mu" style="width:70px">Tarife</span>${[.8,.9,1,1.15,1.3].map(p=>`<span class="btn sm ${g.p===p?'':'s'}" onclick="S.gsm['${cc}'].p=${p};gsmDlg('${cc}')">%${Math.round(p*100)}</span>`).join('')}</div>
 ${g.g5?'<span class="tag a">5G aktif</span>':`<span class="btn s ${S.cash<gsmLic(cc)*.5?'dis':''}" onclick="if(S.cash>=${gsmLic(cc)*.5}){capex(${gsmLic(cc)*.5});S.gsm['${cc}'].g5=1;gsmDlg('${cc}')}">📶 5G'ye geç (${fc(gsmLic(cc)*.5)}, ARPU +%30)</span>`}
 <b>Baz istasyonları (${fc(tc)}/adet)</b>`+CITIES.filter(c=>c.cc===cc).map(c=>{const t=g.tw[c.i]||0,need=Math.ceil(popOf(c.i));return `<div class="li"><div class="f"><b>${c.n}</b><span>${t}/${need} istasyon · kapsama %${Math.round(Math.min(1,t/need)*100)}</span></div><span class="btn sm" onclick="gsmTower('${cc}',${c.i},1)">+1</span><span class="btn sm s" onclick="gsmTower('${cc}',${c.i},5)">+5</span></div>`}).join(''))}

// ====================== KARGO ŞİRKETİ ======================
function cargoCalc(cc){const k=S.kargo[cc];let par=0,rev=0,cost=0;for(const i in k.br){const l=k.br[i],vans=S.veh.filter(v=>v.st==='parcel'&&v.city===+i).length;
 const p=400*l*Math.sqrt(popOf(+i))*(.6+k.sat/250)*cl(1.5-.5*k.p,.2,1.2)*ECO[S.eco.i][1];par+=p;rev+=p*7*incF(cc)*k.p*cpi();cost+=p*3*incF(cc)*(vans?Math.max(.6,1-.05*vans):1)*cpi()+200*incF(cc)*l*cpi()}return {par,rev,cost}}
function cargoDaily(){for(const cc in S.kargo){const k=S.kargo[cc],r=cargoCalc(cc);const n=taxed(CITIES.find(c=>c.cc===cc).i,r.rev-r.cost);k.tot=(k.tot||0)+n;k.par=(k.par||0)+r.par;S.tot.kargo=(S.tot.kargo||0)+n;S.rcat.kargo=(S.rcat.kargo||0)+n;
 k.sat=cl(k.sat+((70-(k.p-1)*40)-k.sat)*.04,0,100);if(R()<.002){k.sat=cl(k.sat-10,0,100);log('📦 '+k.b+' kargolarında gecikme şikâyetleri arttı.','r')}}}
function cargoBuy(cc){const c=2e6*(.5+.5*incF(cc));if(S.cash<c)return;capex(c);S.kargo[cc]={b:(S.name.split(' ')[0]||'Loji')+' Kargo',br:{},p:1,sat:70,inv:c};log('📦 '+CTRY[cc][0]+' kargo şirketi kuruldu!','a');addTL('📦 '+CTRY[cc][0]+' kargo markası');render()}
function cargoBr(cc,i){const k=S.kargo[cc],l=k.br[i]||0,c=Math.round(300e3*incF(cc)*(l+1));if(l>=5||S.cash<c)return;capex(c);k.br[i]=l+1;k.inv+=c;cargoDlg(cc)}
function cargoDlg(cc){const k=S.kargo[cc],r=cargoCalc(cc);
 openM('📦 '+k.b+' — '+CTRY[cc][0],`<div class="st"><div>Günlük gönderi<b>${fn(r.par)}</b></div><div>Günlük ciro<b>${fc(r.rev)}</b></div><div>Günlük kâr<b class="${r.rev>r.cost?'up':'dn'}">${fc(r.rev-r.cost)}</b></div><div>Memnuniyet<b>${Math.round(k.sat)}</b></div><div>Toplam gönderi<b>${fn(k.par||0)}</b></div><div>Toplam kâr<b>${fc(k.tot||0)}</b></div></div>
 <div class="mu">Şehirde şehir içi dağıtıma atanmış kurye araçların varsa gönderi maliyeti düşer.</div>
 <div class="row"><span class="mu" style="width:70px">Fiyat</span>${[.8,.9,1,1.15,1.3].map(p=>`<span class="btn sm ${k.p===p?'':'s'}" onclick="S.kargo['${cc}'].p=${p};cargoDlg('${cc}')">%${Math.round(p*100)}</span>`).join('')}</div>
 <b>Kargo şubeleri</b>`+CITIES.filter(c=>c.cc===cc).map(c=>{const l=k.br[c.i]||0,co=Math.round(300e3*incF(cc)*(l+1));return `<div class="li"><div class="f"><b>${c.n}</b><span>${l?'Sv '+l+'/5':'Şube yok'} · 👥 ${popOf(c.i).toFixed(1)} M</span></div>${l<5?`<span class="btn sm ${S.cash<co?'dis':''}" onclick="cargoBr('${cc}',${c.i})">${l?'⬆️':'Aç'} ${fc(co)}</span>`:'<span class="tag y">MAKS</span>'}</div>`}).join(''))}

// ====================== İNŞAAT ======================
const PROJT={konut:['Konut sitesi','🏘️',30e6,120,'sale'],avm:['AVM','🏬',60e6,180,'prop'],otel:['Otel','🏨',40e6,150,'hotel'],ofis:['Ofis kulesi','🏢',80e6,200,'prop'],
 stad:['Stadyum','🏟️',120e6,240,'pub'],kopru:['Köprü','🌉',150e6,300,'pub'],hast:['Devlet hastanesi','🏥',90e6,220,'pub'],yol:['Otoyol','🛣️',200e6,330,'pub']};
function projCost(k,i){return Math.round(PROJT[k][2]*(.5+.5*incF(C(i).cc))*ctyScale(i)/1e5)*1e5}
function cstDaily(){const cs=S.cst;if(!cs.on)return;
 cs.proj.forEach(p=>{if(p.done)return;const t=PROJT[p.k],w=S.wh[p.c];let daily=p.cost/t[3];
  if(w){[2,6].forEach(k=>{if((w.st[k]||0)>=20){w.st[k]-=20;daily*=.95}})}
  ACUR=curOf(p.c);spend(daily);ACUR=null;p.paid+=daily;p.prog=Math.min(1,p.prog+1/t[3]*(S.pol.min?1.05:1));
  if(R()<.002){const f=p.cost*.01*fineMul();spend(f);p.prog=Math.max(0,p.prog-.02);log('🦺 '+C(p.c).n+' şantiyesinde iş kazası! Ceza '+fc(f),'r');if(R()<.4)addCase('İş kazası davası',pick(['İşçi ailesi','Sendika']),f*3)}
  if(p.prog>=1){p.done=1;log('🏗️ '+t[1]+' '+C(p.c).n+' '+t[0]+' tamamlandı!','a');addTL('🏗️ '+C(p.c).n+' '+t[0]+' tamamlandı');sfx('ach');
   if(t[4]==='pub'){const g=p.val;earn(settle(g,p.c,p.c).net);log('🏛️ Devlet hakedişi ödendi: '+fc(g),'a')}
   else if(t[4]==='prop')S.props.push({c:p.c,k:t[0]==='AVM'?2:1,val:p.cost*1.3,y:.08});
   else if(t[4]==='hotel')S.biz.push({id:S.seq++,k:'hotel',c:p.c,lvl:3,q:1,p:1,sat:65,h:[],d:S.day,inv:p.cost});
   else p.units=200}});
 cs.proj.forEach(p=>{if(p.units>0){const n=Math.min(p.units,Math.max(0,Math.round(rnd(0,3)*ECO[S.eco.i][1]*(holiday()?1.2:1)*(S.ecri&&S.ecri.k==='house'&&S.ecri.u>S.day?.3:1))));if(n){p.units-=n;const g=n*p.cost/200*1.35*cpi();earn(settle(g,p.c,p.c).net);p.sold=(p.sold||0)+n}}});
 if(myCountries().length&&R()<.05&&cs.ten.length<3){const cc=pick(myCountries()),cs2=CITIES.filter(c=>c.cc===cc&&c.land!=='MARS'),c=pick(cs2),k=pick(['stad','kopru','hast','yol']);
  cs.ten.push({id:S.seq++,k,c:c.i,cost:projCost(k,c.i),val:Math.round(projCost(k,c.i)*rnd(1.15,1.35)),close:S.day+ri(10,20),bid:0})}
 cs.ten=cs.ten.filter(t=>{if(S.day<t.close)return true;if(!t.bid)return false;const ch=cl(.35+S.rep/300+(S.pol.mp?.08:0)+(S.pol.min?.2:0)+(t.val-t.bid)/t.val*1.5,.05,.92);
  if(R()<ch){cs.proj.push({id:S.seq++,k:t.k,c:t.c,cost:t.cost,val:t.bid,prog:0,paid:0});log('🏛️ Kamu ihalesini kazandın: '+PROJT[t.k][0]+' ('+C(t.c).n+') '+fc(t.bid),'a');sfx('ach');S.tot.ptend=(S.tot.ptend||0)+1;if(S.pol.min&&R()<.15){S.rep=cl(S.rep-8,0,100);log('📰 Basın: "Bakanın şirketi ihaleyi aldı!" İtibar -8','r')}}
  else log('🏛️ Kamu ihalesini rakip bir müteahhit aldı ('+PROJT[t.k][0]+', '+C(t.c).n+').','r');return false})}
function startProj(k,i){const c=projCost(k,i);if(S.cash<c*.1)return toast('En az %10 nakit gerekli');S.cst.proj.push({id:S.seq++,k,c:i,cost:c,prog:0,paid:0});log('🏗️ '+C(i).n+' '+PROJT[k][0]+' inşaatı başladı.','a');closeM();render()}
function projDlg(k){const hs=Object.keys(S.hubs).map(Number).filter(h=>h!==MARS);openM(PROJT[k][1]+' '+PROJT[k][0],`<div class="mu">Maliyet inşaat süresince günlük ödenir (${PROJT[k][3]} gün). Şehirdeki deponda çelik/kereste varsa maliyet düşer.</div>`+hs.map(h=>`<div class="li"><div class="f"><b>${flg(h)} ${C(h).n}</b><span>${fl(projCost(k,h),curOf(h))}</span></div><span class="btn sm" onclick="startProj('${k}',${h})">${fc(projCost(k,h))}</span></div>`).join(''))}
function ptBid(id,f){const t=S.cst.ten.find(x=>x.id===id);t.bid=Math.round(t.val*f);toast('🏛️ Teklif verildi');render()}

// ====================== SİYASET ======================
const PARTY=[['Kalkınma Partisi','🟠'],['Gelecek Hareketi','🔵'],['Özgürlük Birliği','🟢'],['Halkın Sesi','🔴']];
const BILLS=[['Akaryakıt vergisi indirimi','⛽',()=>{S.fuel*=.92},6,-2],['Lojistik teşvik paketi','📦',()=>{S.taxAdj.TR=(S.taxAdj.TR||0)-.02},2,4],['Asgari ücret artışı','💵',()=>{S.cpi*=1.03},8,-4],
 ['Karbon vergisi artışı','🌱',()=>{S.co2p*=1.3},-3,-3],['Yeni otoyol yatırımı','🛣️',()=>{S.cst.ten.push({id:S.seq++,k:'yol',c:1,cost:projCost('yol',1),val:Math.round(projCost('yol',1)*1.3),close:S.day+15,bid:0})},4,3],
 ['Kurumlar vergisi artışı','🏛️',()=>{S.taxAdj.TR=(S.taxAdj.TR||0)+.03},3,-6],['Sağlık reformu','🏥',()=>{S.rep=cl(S.rep+1,0,100)},7,0],['Esnafa kredi desteği','🏪',()=>{S.biz.forEach(b=>b.sat=cl(b.sat+5,0,100))},6,2]];
function polDaily(){const p=S.pol;PARTY.forEach((x,i)=>{p.pp[i]=cl(p.pp[i]+rnd(-.6,.6),3,60)});if(p.own)p.pp[p.party]=cl(p.pp[p.party]+(S.rep-50)/400,1,60);
 if(p.mp&&S.day%30===0){earn(8e3*cpi());p.inf+=4+Math.round(S.rep/25)}
 if(p.mp&&R()<.035&&!p.bill){const b=pick(BILLS);p.bill={i:BILLS.indexOf(b),d:S.day+5};log('🏛️ Mecliste yeni yasa teklifi: '+b[1]+' '+b[0]+'. Oyunu Siyaset ekranından ver.','y');toast('🏛️ Yasa oylaması!')}
 if(p.bill&&S.day>=p.bill.d){const b=BILLS[p.bill.i],gov=govParty(),pass=R()<cl(.5+(p.bill.v===1?.08:p.bill.v===-1?-.08:0)+(p.bill.lob||0)+(gov===p.party&&p.bill.v===1?.1:0),.05,.95);
  if(pass){b[2]();log('✅ Yasa kabul edildi: '+b[0],'a')}else log('❌ Yasa reddedildi: '+b[0],'r');if(p.bill.v)p.vp=cl(p.vp+(p.bill.v===1?b[3]:-b[3])*.5,0,100);p.bill=null}
 if(S.day===p.next-60&&p.cand)log('🗳️ Seçim kampanyası başladı! 60 gün içinde miting ve reklam yap.','y');
 if(S.day>=p.next){if(p.cand){const sh=voteShare();const win=sh>=35;log('🗳️ Seçim sonucu: oy oranın %'+sh.toFixed(1)+' — '+(win?'MİLLETVEKİLİ SEÇİLDİN!':'kaybettin.'),win?'a':'r');
   if(win){p.terms=(p.terms||0)+1;p.mp=1;addTL('🏛️ Milletvekili seçildin (%'+sh.toFixed(1)+')');sfx('ach');S.tot.elec=(S.tot.elec||0)+1}else{p.mp=0;p.min=0}
   const gov=govParty();if(p.mp&&gov===p.party&&p.inf>=60&&!p.min){p.offer=1;log('📞 Partin iktidar oldu! Ulaştırma Bakanlığı teklifi geldi. Siyaset ekranından yanıtla.','y')}}
  p.next=S.day+720;p.camp=0;p.cand=0}
 if(p.min&&R()<.0015){S.rep=cl(S.rep-15,0,100);log('📰 Çıkar çatışması skandalı! Bakan olarak şirketine kayırma iddiası. İtibar -15','r');if(R()<.3){p.min=0;log('🏛️ Bakanlıktan istifa etmek zorunda kaldın.','r')}}}
function govParty(){const p=S.pol;let b=0;p.pp.forEach((v,i)=>{if(v>p.pp[b])b=i});return b}
function voteShare(){const p=S.pol,jobs=S.crew.length+S.biz.reduce((s,b)=>s+bizCalc(b).staff,0);return cl(10+p.pp[p.party]*.35+S.rep*.15+Math.min(15,jobs/400)+Math.min(15,p.camp)+p.vp*.1+rnd(-8,8)+(p.mp?3:0),1,85)}
function joinParty(i,own){const p=S.pol;if(own){if(S.cash<5e6)return toast('Yetersiz bakiye');capex(5e6);p.own=1;p.party=PARTY.length;PARTY.push([S.name.split(' ')[0]+' Partisi','🟡']);p.pp.push(4)}else{p.party=i;p.own=0}log('🏛️ '+PARTY[p.party][0]+' saflarına katıldın.','a');render()}
function candidacy(){const p=S.pol;if(S.cash<250e3||p.cand||p.party<0)return;capex(250e3);p.cand=1;log('🗳️ Milletvekili adaylığın onaylandı!','a');render()}
function campaign(k){const p=S.pol,a={rally:[200e3,1.5],tv:[2e6,4],social:[300e3,1.8],door:[80e3,.6]}[k];if(!p.cand||S.cash<a[0])return toast('Yetersiz bakiye');spend(a[0]);p.camp+=a[1]*rnd(.7,1.2);toast('📣 Kampanya etkisi +'+a[1]);render()}
function voteBill(v){const p=S.pol;if(!p.bill)return;p.bill.v=v;render()}
function lobbyBill(){const p=S.pol;if(!p.bill||p.inf<15)return;p.inf-=15;p.bill.lob=(p.bill.lob||0)+.15;toast('🤝 Nüfuzunla oyları etkiledin');render()}
function lobby(cc){const c=2e6*(.5+.5*incF(cc));if(S.cash<c)return toast('Yetersiz bakiye');spend(c);if(R()<.15*fineMul()){S.rep=cl(S.rep-10,0,100);spend(c);log('📰 '+CTRY[cc][0]+' lobi faaliyetin skandala dönüştü! Ceza ve itibar kaybı.','r');addCase('Lobi soruşturması',CTRY[cc][0]+' savcılığı',c*2)}
 else if(R()<.55){S.taxAdj[cc]=(S.taxAdj[cc]||0)-.02;log('🤝 '+CTRY[cc][0]+' lobi başarılı: kurumlar vergisi -%2.','a')}else log('🤝 '+CTRY[cc][0]+' lobi sonuçsuz kaldı.','y');render()}

// ====================== HUKUK ======================
function addCase(t,opp,amt){S.cases.push({id:S.seq++,t,opp,amt:Math.round(amt),d:0});log('⚖️ Dava açıldı: '+t+' ('+opp+') — '+fc(amt),'r');toast('⚖️ Yeni dava!')}
function caseWin(){return cl(.45+(anyMod('law')?.15:0)+(S.lawyer?.15:0)+(S.pol.mp?.05:0),.1,.9)}
function casesDaily(){S.cases=S.cases.filter(k=>{if(!k.d||S.day<k.d)return true;if(R()<caseWin()){earn(k.amt*.1);S.rep=cl(S.rep+1,0,100);log('⚖️ Davayı kazandın: '+k.t,'a')}else{spend(k.amt*1.2);S.rep=cl(S.rep-3,0,100);log('⚖️ Davayı kaybettin: '+k.t+' — '+fc(k.amt*1.2),'r')}return false});
 if(S.lawyer&&S.day%30===0)spend(60e3*cpi());
 S.inv=S.inv.filter(x=>{if(S.day<x.d)return true;log('🔎 Kaza soruşturması ('+x.n+'): kusur oranın %'+x.f,x.f>50?'r':'a');if(x.f>50&&R()<.55)addCase('Trafik kazası tazminatı','Karşı taraf',x.amt*(x.f/100));return false})}
function settleCase(id){const k=S.cases.find(x=>x.id===id);if(!k||S.cash<k.amt*.6)return;spend(k.amt*.6);S.cases=S.cases.filter(x=>x!==k);log('⚖️ Uzlaşıldı: '+k.t,'y');render()}
function courtCase(id){const k=S.cases.find(x=>x.id===id);if(!k)return;k.d=S.day+30;render()}

// ====================== FUARLAR, İLİŞKİLER ======================
const FAIRS=[[55,'İstanbul','Lojistik Zirvesi İstanbul'],[120,'Münih','Transport Lojistik Münih'],[200,'Bakü','Hazar Ticaret Fuarı'],[260,'Şanghay','Kanton İhracat Fuarı'],[300,'Dubai','Körfez Ticaret Fuarı'],[340,'Chicago','Kuzey Amerika Lojistik Fuarı']];
function fairNow(){const d=S.day%360;return FAIRS.find(f=>d>=f[0]&&d<f[0]+6)}
function attendFair(sz){const f=fairNow();if(!f||S.fairD===S.day-(S.day%360)+f[0])return;const c=[100e3,400e3,1.5e6][sz];if(S.cash<c)return toast('Yetersiz bakiye');spend(c);S.fairD=S.day-(S.day%360)+f[0];
 const ci=cityIdx(f[1]),n=[3,6,12][sz];for(let k=0;k<n;k++){const before=S.con.length;for(let t=0;t<8&&S.con.length===before;t++)genCon();const c2=S.con[S.con.length-1];if(S.con.length>before){c2.vip=1;c2.pay=Math.round(c2.pay*1.25)}}
 S.cl=S.cl.map(x=>cl(x+[2,5,8][sz],0,100));S.rep=cl(S.rep+[1,2,4][sz],0,100);S.tot.fair=(S.tot.fair||0)+1;log('🎪 '+f[2]+' fuarına katıldın! '+n+' VIP teklif geldi.','a');addTL('🎪 '+f[2]);sfx('ach');render()}
const RELC=['TR','US','RU','DE','GB','CN','AZ','AE','JP','IR','SA','KZ','FR','IN','BR'];
function relKey(a,b){return a<b?a+'_'+b:b+'_'+a}
function relDaily(){RELC.forEach((a,i)=>RELC.slice(i+1).forEach(b=>{const k=relKey(a,b);if(S.rel[k]===undefined)S.rel[k]=Math.round(rnd(-20,50));S.rel[k]=cl(S.rel[k]+rnd(-1.5,1.5)+(S.rel[k]<0?.1:-.05),-100,100);
 if(S.rel[k]<-70&&R()<.01&&!S.emb.some(e=>e.u>S.day&&relKey(e.a,e.b)===k)){S.emb.push({a,b,u:S.day+ri(20,50)});log('🚫 İlişkiler koptu: '+CTRY[a][0]+' – '+CTRY[b][0]+' ambargosu!','r')}}))}
function relOf(a,b){return S.rel[relKey(a,b)]||0}
