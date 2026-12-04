'use strict';
// ====================== VERİ ======================
TECH.push({id:'autoship',n:'Otonom gemiler',ic:'🛳️',d:'Gemi, feribot ve nehir gemisi ekip maliyeti -%60',c:120e6,t:25,l:11,r:['auto','lng']},
 {id:'autoplane',n:'Otonom uçaklar',ic:'🛩️',d:'Uçak ekip maliyeti -%50, kaza -%20',c:200e6,t:30,l:12,r:['auto','saf']});
const CFUEL={SA:.35,IR:.15,AE:.6,RU:.55,KZ:.5,AZ:.55,EG:.4,NG:.5,US:.85,CA:1,MX:.9,CN:.95,IN:1.05,TR:1.35,DE:1.5,GB:1.55,FR:1.5,NL:1.6,IT:1.5,ES:1.35,GR:1.45,PL:1.25,RO:1.2,HU:1.3,RS:1.2,CH:1.6,GE:.9,JP:1.2,KR:1.25,SG:1.4,HK:1.6,AU:1.1,NZ:1.3,BR:1.05,AR:.8,CL:1.1,PE:1,CO:.7,PK:.9,TH:1,ID:.75,PH:1,ZA:1.1,KE:1.1,MA:1.1,BE:1.55,AT:1.4,PA:.95};
const cfuel=i=>CFUEL[C(i).cc]||1.1;
NAV.splice(NAV.findIndex(x=>x[0]==='market')+1,0,['biz','🏪','İşletme'],['pol','🏛️','Siyaset']);
MORE.push(['law','⚖️','Hukuk & davalar','Davalar, kaza soruşturmaları, avukat'],['fairs','🎪','Fuarlar & diplomasi','Uluslararası fuarlar, ülke ilişkileri'],['ctr','🧊','Konteyner takibi','Her konteynerin yolculuğu'],
 ['badges','🎖️','Rozet vitrini','Bronz, gümüş, altın rozetler'],['friends','🌐','Arkadaşlarla yarış & çevrimiçi','Meydan okuma kodu, liderlik tablosu, gerçek kurlar']);
const PLATE=()=>['LJ','TR','AZ','EU'][ri(0,3)]+'U'+ri(1e6,9999999);

// ====================== KAYIT GEÇİŞİ ======================
const _mig2=mig;
mig=function(){_mig2();const D5={biz:[],fran:{},gsm:{},kargo:{},cst:{on:0,proj:[],ten:[]},pol:{party:-1,own:0,mp:0,min:0,inf:0,vp:50,pp:[22,20,15,18],next:360,camp:0,cand:0,bill:null,terms:0,ownName:''},
  cases:[],inv:[],lawyer:0,rel:{},fairD:-999,ctr:[],psat:{bus:70,ferry:70,pax:70},pq:{},cold:{},escort:0,prio:0,seed:0};
 for(const k in D5)if(S[k]===undefined)S[k]=D5[k];
 PARTY.length=4;if(S.pol.own){PARTY.push([S.pol.ownName||(S.name.split(' ')[0]+' Partisi'),'🟡']);while(S.pol.pp.length<5)S.pol.pp.push(4)}
 S.veh.forEach(v=>{if(!v.pc)v.pc={eng:v.cond,body:v.cond,tire:v.cond};if(!v.hist)v.hist=[];v.dels=v.dels||0;v.accs=v.accs||0;v.reps=v.reps||0});
 if(S.seed)R=rng(S.seed+S.day*7919)};
const _jp=joinParty;joinParty=function(i,own){_jp(i,own);if(own)S.pol.ownName=PARTY[S.pol.party][0]};
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function vhist(v,t){v.hist.unshift({d:S.day+1,t});if(v.hist.length>15)v.hist.length=15}

// ====================== FORMÜL KANCALARI ======================
let FDEST=null;
const _fuelCost2=fuelCost;
fuelCost=function(v,d,a){let x=_fuelCost2(v,d,a);const m=M[v.m];if(a===undefined||m.fp||m.cat==='rocket')return x;let f=cfuel(a);if(FDEST!=null&&v.fuelS==='cheap')f=Math.min(f,cfuel(FDEST));
 const gs=S.biz.filter(b=>b.k==='gas'&&C(b.c).cc===C(a).cc).length;return x*f*(1-Math.min(.1,.01*gs))};
const _vCrew2=vCrew;vCrew=function(v){const c=M[v.m].cat;let x=_vCrew2(v);if(hasT('autoship')&&['ship','ferry','barge'].includes(c))x*=.4;if(hasT('autoplane')&&['plane','pax','airship'].includes(c))x*=.5;return x};
const _paxLoad=paxLoad;paxLoad=function(cat){return cl(_paxLoad(cat)*(.7+(S.psat[cat]||70)/170),.05,1)};
const _settle2=settle;
settle=function(g,a,b,o){const r=_settle2(g,a,b,o);if(r.cus>0){const rel=relOf(C(a).cc,C(b).cc);let adj=0;if(rel>60||(o&&o.docs===1))adj=r.cus;else if(o&&o.docs===-1)adj=-r.cus;
 if(adj){r.net+=g*r.fx*adj;S.tot.tax-=g*r.fx*adj;r.cus-=adj}}return r};
const _vval=vval;vval=function(v){let x=_vval(v);if(v.legend)x*=1.2;if(v.pc)x*=.85+.15*v.pc.body/100;return x};
const _service2=service;service=function(v,silent){_service2(v,silent);if(v.pc)v.pc={eng:100,body:100,tire:100};v.reps=(v.reps||0)+1;vhist(v,'🔧 Tam bakım')};
function partCost(v,k){return Math.round(M[v.m].price*{eng:.02,body:.012,tire:.006}[k]*(100-v.pc[k])/100*(S.parts>0?.7:1)*(S.mega.shop?.7:1))}
function repairPart(id,k){const v=S.veh.find(x=>x.id===id),c=partCost(v,k);if(S.cash<c||v.st!=='idle')return;spend(c);v.spent+=c;v.pc[k]=100;v.cond=Math.round((v.pc.eng+v.pc.body+v.pc.tire)/3);v.reps++;vhist(v,'🔧 '+{eng:'Motor',body:'Gövde',tire:'Lastik'}[k]+' onarımı');vinfo(id)}

// ====================== HAREKET KANCALARI ======================
const _nextLeg2=nextLeg;
nextLeg=function(v){const L0=v.legs[0];FDEST=L0?L0.b:null;_nextLeg2(v);FDEST=null;if(v.st!=='move'||!v.leg)return;const L=v.leg,m=M[v.m],c=CATS[m.cat];let add=0;
 if(m.cat==='truck'||m.cat==='bus'){add+=Math.floor(L.d/1400)*.03;if(v.fuelS==='cheap')add+=.08}
 if(v.pc&&v.pc.tire<30)add+=(L.e-L.s)*.05;
 if(c.sea){if(pirateRisk(L.a,L.b)>0&&S.escort){const fee=15e3+VS(v).cap*.4;spend(fee);v.spent+=fee;if(L.inc==='pir'&&R()<.9)L.inc=null}
  let q=0;[L.a,L.b].forEach(i=>{if(!(S.slots[i]&&S.slots[i].p)&&!termL(i,'p'))q+=S.pq[i]||0});if(q>.8&&S.prio){const f=20e3+VS(v).cap*.5;spend(f);v.spent+=f;q=.3}add+=q;
  if(L.con){const k=S.con.find(x=>x.id===L.con);if(k){if(!k.ctr){k.ctr=PLATE();S.ctr.unshift({id:k.ctr,cargo:k.cargo,o:k.fo,d:k.fd,ev:[]});if(S.ctr.length>60)S.ctr.length=60}
   const t=S.ctr.find(x=>x.id===k.ctr);if(t){t.ev.push({d:S.day+1,t:'🚢 '+vname(v)+' ile yüklendi: '+C(L.a).n+' → '+C(L.b).n});canalFees(L.a,L.b,1).forEach(f=>t.ev.push({d:S.day+1,t:'⚓ '+f[0]+' geçişi'}));if(q>.5)t.ev.push({d:S.day+1,t:'⏳ Liman kuyruğu '+fd(q)})}}}}
 L.e+=add};
const _arrive2=arrive;
arrive=function(v){const L=v.leg,c0=v.cond,d0=S.tot.del,inc=L.inc,k=L.con&&S.con.find(x=>x.id===L.con);_arrive2(v);
 const dd=S.tot.del-d0;if(dd>0){v.dels+=dd;if(k&&k.ctr){const t=S.ctr.find(x=>x.id===k.ctr);if(t)t.ev.push({d:S.day+1,t:'✅ Teslim edildi: '+C(k.fd).n})}}
 if(inc==='acc'){v.accs++;vhist(v,'💥 Kaza: '+C(L.a).n+' → '+C(L.b).n);const cr=crewOf(v);const f=Math.round(cl(rnd(10,90)-(cr?cr.lvl*6:0)-S.safety*8-(v.up.bbox?15:0)+(v.pc&&v.pc.tire<30?20:0),0,100));S.inv.push({n:vname(v),d:S.day+5,f,amt:M[v.m].price*.1})}
 if(v.pc&&c0>v.cond){const dl=c0-v.cond;v.pc.eng=Math.max(5,v.pc.eng-dl*rnd(.8,1.2));v.pc.body=Math.max(5,v.pc.body-dl*rnd(.5,1));v.pc.tire=Math.max(5,v.pc.tire-dl*rnd(1,1.5));v.cond=Math.round((v.pc.eng+v.pc.body+v.pc.tire)/3)}
 if(!v.legend&&(v.dels>=150||v.km>=1.5e6)){v.legend=1;S.rep=cl(S.rep+1,0,100);log('🏆 '+vname(v)+' #'+v.id+' EFSANE ARAÇ oldu! ('+fn(v.dels)+' teslimat, '+fn(v.km)+' km)','y');addTL('🏆 Efsane araç: '+vname(v));vhist(v,'🏆 Efsane araç rozeti')}};
const _newV2=newV;newV=function(mid,city,o){const v=_newV2(mid,city,o);v.pc={eng:v.cond,body:v.cond,tire:v.cond};v.hist=[{d:S.day+1,t:'🛒 Filoya katıldı ('+C(city).n+')'}];v.dels=0;v.accs=0;v.reps=0;return v};

// ====================== GÜNLÜK ======================
const _daily3=daily;
daily=function(){_daily3();bizDaily();gsmDaily();cargoDaily();cstDaily();polDaily();casesDaily();relDaily();
 CITIES.forEach(c=>{if(c.port&&c.wp)S.pq[c.i]=cl((S.pq[c.i]||0)*.7+(R()<.15?rnd(0,2.5)*Math.min(1.5,popOf(c.i)/8):0),0,3)});
 for(const ci in S.cold)if(S.cold[ci]&&!hasMod(+ci,'solar')&&R()<.0008){spend(300e3);log('🔌 '+C(+ci).n+' soğuk hava deposunda elektrik kesintisi! Ürün kaybı 300 B $','r')}
 ['bus','ferry','pax'].forEach(k=>{const vs=S.veh.filter(v=>M[v.m].cat===k);if(!vs.length)return;const bad=vs.filter(v=>v.st==='wait'||v.st==='rest').length/vs.length,cond=vs.reduce((s,v)=>s+v.cond,0)/vs.length;
  const tg=80-bad*60-(S.fare[k]-1)*50+(cond-70)*.3;S.psat[k]=cl(S.psat[k]+(tg-S.psat[k])*.08,0,100)});
 if(S.biz.some(b=>b.k==='hosp'))S.crew.forEach(c=>{if(c.inj>S.day)c.inj--});
 if(S.seed)R=rng(S.seed+S.day*7919)};

// ====================== GÜMRÜK EVRAKI MİNİ OYUNU ======================
const DOCS=[['fatura','Ticari fatura'],['cmr','CMR (karayolu)'],['kons','Konşimento (deniz)'],['awb','AWB (hava)'],['cim','CIM (demiryolu)'],['mense','Menşe şahadetnamesi'],['saglik','Sağlık sertifikası'],['adr','ADR belgesi'],['atr','A.TR dolaşım belgesi']];
function docsNeed(c){const cat=c.cat,n=['fatura','mense'];n.push({truck:'cmr',ship:'kons',plane:'awb',train:'cim',barge:'cmr',airship:'awb'}[cat]||'cmr');if(c.eq==='frigo'||c.eq==='live')n.push('saglik');if(c.eq==='adr'||c.eq==='tank')n.push('adr');
 if(['TR'].includes(C(c.fo).cc)&&ctry(c.fd)[8]==='AB'||['TR'].includes(C(c.fd).cc)&&ctry(c.fo)[8]==='AB')n.push('atr');return n}
const _assign2=assign;
assign=function(cid,vid){const c=S.con.find(x=>x.id===cid);if(OPT.docs&&c&&!c.docs&&C(c.fo).cc!==C(c.fd).cc&&c.stg.length===1){window._dc={cid,vid};
 openM('📋 Gümrük evrakı: '+C(c.fo).n+' → '+C(c.fd).n,`<div class="mu">${c.cargo} · ${CATS[c.cat].n}. Gerekli belgeleri seç. Doğru set gümrük masrafını sıfırlar, eksik/yanlış set masrafı ikiye katlar.</div>`+DOCS.map(d=>`<label class="row"><input type="checkbox" style="width:auto" class="dck" value="${d[0]}"> ${d[1]}</label>`).join('')+`<span class="btn" onclick="docsDone()">📤 Gümrüğe sun</span>`);return}
 _assign2(cid,vid)};
function docsDone(){const o=window._dc;if(!o)return;const c=S.con.find(x=>x.id===o.cid),sel=[...document.querySelectorAll('.dck:checked')].map(e=>e.value).sort().join(),need=docsNeed(c).sort().join();
 c.docs=sel===need?1:-1;toast(c.docs===1?'✅ Evraklar eksiksiz! Gümrük masrafı yok':'❌ Evrak hatalı! Gümrük masrafı 2 katı');if(c.docs===1){S.tot.docs=(S.tot.docs||0)+1}window._dc=null;_assign2(o.cid,o.vid)}

// ====================== SENDİKA PAZARLIĞI ======================
settleStrike=function(){const n=window._neg=window._neg||{dem:+rnd(.08,.2).toFixed(2),thr:0,r:0};n.thr=n.thr||n.dem*rnd(.65,.95);negDlg()};
function negDlg(){const n=window._neg;openM('✊ Sendika pazarlığı',`<div>Sendikanın talebi: <b class="dn">+%${Math.round(n.dem*100)}</b> maaş artışı. Tur ${n.r+1}/3</div><div class="mu">Teklifin kabul eşiğinin altında kalırsa sendika karşı teklif verir; 3 turda anlaşma olmazsa grev uzar.</div>
 <div class="row" style="flex-wrap:wrap">${[.02,.04,.06,.08,.1,.12,.15,.2].map(o=>`<span class="btn sm ${o>=n.dem?'g':'s'}" onclick="negOffer(${o})">+%${Math.round(o*100)}</span>`).join('')}</div>`)}
function negOffer(o){const n=window._neg;if(o>=n.thr){S.pay=Math.min(1.8,Math.round((S.pay+o)*100)/100);S.strike=null;S.mood=cl(S.mood+10+(n.dem-o)*50,0,100);S.union=cl(S.union-8,0,100);log('🤝 Sendikayla +%'+Math.round(o*100)+' zamda anlaşıldı. Grev bitti.','a');window._neg=null;closeM();render();return}
 n.r++;n.dem=Math.max(n.thr,+(n.dem-(n.dem-o)*.4).toFixed(2));if(n.r>=3){if(S.strike)S.strike.u+=5;S.mood=cl(S.mood-5,0,100);log('✊ Pazarlık çöktü! Grev 5 gün uzadı.','r');window._neg=null;closeM();render();return}toast('Sendika karşı teklif verdi: +%'+Math.round(n.dem*100));negDlg()}

// ====================== ARAÇ GÖRSELİ (modifiye, logo, efsane) ======================
function vsvgV(v){const m=M[v.m];let s=vsvg(m);const u=v.up,cat=m.cat,ex=[];
 if(cat==='truck'){if(u.aero)ex.push('<path d="M43 11 L52 6 L54 11Z" fill="#9aa4ab"/>');if(u.sleep)ex.push('<rect x="43" y="5" width="9" height="6" fill="'+m.col+'"/>');if(u.xtank)ex.push('<rect x="40" y="22" width="7" height="3" rx="1" fill="#cbd5e1"/>');
  ex.push(`<text x="12" y="20" font-size="9">${S.logo.ic}</text>`);if(u.gps)ex.push('<path d="M56 11 V5" stroke="#ccc"/><circle cx="56" cy="5" r="1.2" fill="#ef4444"/>')}
 else if(['ship','ferry','barge'].includes(cat))ex.push(`<text x="10" y="29" font-size="7">${S.logo.ic}</text>`);else if(cat==='plane'||cat==='pax')ex.push(`<text x="4" y="12" font-size="6">${S.logo.ic}</text>`);
 if(v.legend)ex.push('<text x="52" y="8" font-size="8">🏆</text>');if(v.pc&&v.pc.body<40)ex.push('<path d="M8 10 l4 5 l-3 3" stroke="#000" stroke-width=".8" fill="none" opacity=".6"/>');
 return s.replace('</svg>',ex.join('')+'</svg>')}
const _vcard2=vcard;vcard=function(v){return _vcard2(v).replace(em(M[v.m]),`<div class="em">${vsvgV(v)}</div>`)};
const _vinfo2=vinfo;
vinfo=function(id){_vinfo2(id);const v=S.veh.find(x=>x.id===id);if(!v)return;const e=document.querySelector('#mbd .em');if(e)e.innerHTML=vsvgV(v);
 const p=v.pc||{eng:v.cond,body:v.cond,tire:v.cond},cat=M[v.m].cat;
 bodyAdd(`<b>🔩 Parça durumu</b><div class="grid g3">${[['eng','⚙️ Motor','Arıza riski'],['body','🚘 Gövde','Değer & hasar'],['tire','🛞 Lastik','Kaza & hız']].map(([k,n,d])=>`<div class="li"><div class="f"><b>${n} %${Math.round(p[k])}</b><span>${d}</span></div>${p[k]<99&&v.st==='idle'?`<span class="btn sm s" onclick="repairPart(${id},'${k}')">${fc(partCost(v,k))}</span>`:''}</div>`).join('')}</div>
 <b>📒 Araç kariyeri ${v.legend?'<span class="tag y">🏆 Efsane araç</span>':''}</b><div class="st"><div>Teslimat<b>${fn(v.dels||0)}</b></div><div>Kaza<b>${v.accs||0}</b></div><div>Onarım<b>${v.reps||0}</b></div></div>
 <div class="log">${(v.hist||[]).slice(0,6).map(h=>`<div><span class="mu">Gün ${h.d}</span> · ${h.t}</div>`).join('')}</div>
 <div class="row" style="flex-wrap:wrap">${['truck','bus'].includes(cat)?`<span class="btn sm ${v.fuelS==='cheap'?'':'s'}" onclick="S.veh.find(x=>x.id===${id}).fuelS=${v.fuelS==='cheap'?"''":"'cheap'"};vinfo(${id})">⛽ Yakıt: ${v.fuelS==='cheap'?'ucuz ülkede doldur (+mola)':'yolda doldur'}</span>`:''}
 <span class="btn sm s" onclick="FOLLOW=${id};closeM();go('map')">🎥 Haritada takip et</span>${v.st==='idle'?`<span class="btn sm s" onclick="PLAN={vid:${id},s:[]};closeM();go('map');toast('🗺️ Haritada şubelere dokunarak durak ekle')">🗺️ Haritada rota planla</span>`:''}</div>`)};

// ====================== HARİTA: takip, rota planı, ışıklar, ilişkiler ======================
let FOLLOW=null,PLAN=null;
const _cityDlg2=cityDlg;
cityDlg=function(i){if(PLAN){const v=S.veh.find(x=>x.id===PLAN.vid);if(!v){PLAN=null;return}const m=M[v.m],last=PLAN.s.length?PLAN.s[PLAN.s.length-1]:v.city;
 if(!S.hubs[i])return toast('Sadece şubeler durak olabilir');if(PLAN.s.includes(i))return toast('Bu durak zaten var');if(!feas(m.cat,last,i,VS(v)))return toast(CATS[m.cat].n+' bu şehre gidemez');PLAN.s.push(i);render();return}
 _cityDlg2(i);const own=S.hubs[i],bz=S.biz.filter(b=>b.c===i),q=S.pq[i]||0;
 bodyAdd(`<div class="row" style="flex-wrap:wrap"><span class="btn sm" onclick="closeM();go('cityview',{c:${i}})">🏙️ Şehri gez</span>${C(i).port?`<span class="chip">⏳ Liman kuyruğu ${q>.05?fd(q):'yok'}</span>`:''}
 ${own?(S.cold[i]?'<span class="chip">🧊 Soğuk hava deposu</span>':`<span class="btn sm s ${S.cash<1.5e6?'dis':''}" onclick="if(S.cash>=1.5e6){capex(1.5e6);S.cold[${i}]=1;closeM();cityDlg(${i})}">🧊 Soğuk hava deposu kur (1,5 M $)</span>`):''}</div>
 ${bz.length?`<b>İşletmelerin</b>${bz.map(b=>`<div class="li" onclick="bizDlg(${b.id})"><div class="f"><b>${BIZ[b.k][1]} ${BIZ[b.k][0]}</b><span>Sv ${b.lvl} · ${fc(b.h[b.h.length-1]||0)}/gün</span></div></div>`).join('')}`:''}`)};
const _decorate=decorate;decorate=function(c,st){_decorate(c,st);if(S.cold[c.o]&&c.eq==='frigo')c.pay=Math.round(c.pay*1.15)};
const _drawMap2=drawMap;
drawMap=function(){const cv=document.getElementById('mapc');if(cv&&FOLLOW!=null){const v=S.veh.find(x=>x.id===FOLLOW);if(v){let p=[C(v.city).lat,C(v.city).lon];if(v.st==='move'&&v.leg){const P=legPath(M[v.m].cat,v.leg.a,v.leg.b);p=pathPos(P,cl((S.t-v.leg.s)/(v.leg.e-v.leg.s),0,1))}MV.x=p[1];MV.y=p[0];if(MV.z<4)MV.z=4}}
 _drawMap2();if(!cv)return;const x=cv.getContext('2d'),w=cv.clientWidth,h=cv.clientHeight,f=S.t%1,dark=(1-(.5+.5*Math.cos(2*Math.PI*(f-.5))));
 if(dark>.3){CITIES.forEach(c=>{if(c.land==='MARS')return;const p=proj(c.lon,c.lat,cv);if(p[0]<-30||p[0]>w+30||p[1]<-30||p[1]>h+30)return;const r=(3+Math.sqrt(popOf(c.i))*2.2)*Math.min(2,MV.z/2.2),g=x.createRadialGradient(p[0],p[1],0,p[0],p[1],r);
  g.addColorStop(0,`rgba(255,214,120,${(.55*dark).toFixed(2)})`);g.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=g;x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill()})}
 if(MAPREL){const mc=myCountries().filter(c=>RELC.includes(c)),cap={};mc.forEach(cc=>{cap[cc]=CITIES.find(c=>c.cc===cc&&S.hubs[c.i])});RELC.forEach(cc=>{if(!cap[cc])cap[cc]=CITIES.find(c=>c.cc===cc)});
  mc.forEach(a=>RELC.forEach(b=>{if(a===b||!cap[a]||!cap[b])return;const r=relOf(a,b);if(Math.abs(r)<35)return;const p=proj(cap[a].lon,cap[a].lat,cv),q=proj(cap[b].lon,cap[b].lat,cv);x.strokeStyle=r>0?`rgba(53,211,154,${Math.min(.8,r/100)})`:`rgba(255,107,91,${Math.min(.8,-r/100)})`;x.lineWidth=1.5;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}));x.lineWidth=1}
 if(PLAN){const v=S.veh.find(y=>y.id===PLAN.vid);if(v){const st=[v.city].concat(PLAN.s);x.strokeStyle='#f4bf45';x.setLineDash([6,4]);x.lineWidth=2.5;for(let i=0;i+1<st.length;i++)strokePath(x,cv,legPath(M[v.m].cat,st[i],st[i+1]).pts);x.setLineDash([]);x.lineWidth=1}}};
let MAPREL=0;
const _mapS=SCR.map;SCR.map=()=>_mapS()+(PLAN?`<div class="maplg" style="bottom:auto;top:44px;max-width:60%">🗺️ Rota: ${[C(S.veh.find(v=>v.id===PLAN.vid).city).n].concat(PLAN.s.map(i=>C(i).n)).join(' → ')}<div class="row" style="margin-top:4px"><span class="btn sm g ${PLAN.s.length<2?'dis':''}" onclick="planSave()">💾 Kaydet</span><span class="btn sm s" onclick="PLAN.s.pop();render()">↩</span><span class="btn sm r" onclick="PLAN=null;render()">✖</span></div></div>`:'')
 +(FOLLOW!=null?`<div class="maplg" style="bottom:auto;top:44px">🎥 Takip: ${(S.veh.find(v=>v.id===FOLLOW)?vname(S.veh.find(v=>v.id===FOLLOW)):'')} <span class="btn sm s" onclick="FOLLOW=null;render()">✖</span></div>`:'')
 +`<div class="mapui" style="top:auto;bottom:100px;right:10px"><button class="ib" onclick="MAPREL=MAPREL?0:1" title="İlişkiler">🤝</button></div>`;
function planSave(){const st=PLAN.s.slice(),v=S.veh.find(x=>x.id===PLAN.vid),m=M[v.m];if(st.length<2)return;if(!feas(m.cat,st[st.length-1],st[0],VS(v)))return toast('Son duraktan başa dönülemiyor');PLAN=null;setRoute(v.id,st)}

// ====================== ŞEHİR YAKINLAŞTIRMA GÖRÜNÜMÜ ======================
SCR.cityview=()=>{const i=sub.c!=null?sub.c:0;return `<div class="row" style="margin-bottom:6px"><b style="flex:1">${flg(i)} ${C(i).n} · 👥 ${popOf(i).toFixed(1)} M</b><span class="btn sm s" onclick="go('map')">🗺️ Harita</span><span class="btn sm s" onclick="cityDlg(${i})">ℹ️</span></div><canvas id="cityc" style="width:100%;height:calc(100% - 40px);display:block;border-radius:14px;background:#13262d"></canvas>`};
let CVC=null;
function cityModel(i){const seed=i*9301+49297;let s=seed;const r=()=>{s=(s*9301+49297)%233280;return s/233280};const g=12,b=[];for(let y=0;y<g;y++)for(let x=0;x<g;x++){if(x%4===0||y%4===0)continue;const h=1+Math.floor(r()*(2+Math.sqrt(popOf(i))*1.4));b.push([x,y,h,r()])}return {g,b}}
function drawCity(ts){const cv=document.getElementById('cityc');if(!cv)return;const i=sub.c!=null?sub.c:0,w=cv.clientWidth,h=cv.clientHeight,dp=devicePixelRatio||1;if(cv.width!==w*dp||cv.height!==h*dp){cv.width=w*dp;cv.height=h*dp}
 if(!CVC||CVC.i!==i)CVC={i,m:cityModel(i)};const x=cv.getContext('2d');x.setTransform(dp,0,0,dp,0,0);const night=(1-(.5+.5*Math.cos(2*Math.PI*((S.t%1)-.5))));x.fillStyle=night>.5?'#0a1418':'#1d3a2f';x.fillRect(0,0,w,h);
 const {g,b}=CVC.m,s=Math.min(w/(g*1.9),h/(g*1.05)),ox=w/2,oy=h*.08,P=(gx,gy,z)=>[ox+(gx-gy)*s*.866,oy+(gx+gy)*s*.5-z*s*.6];
 // yollar
 x.fillStyle='#3a4a50';for(let k=0;k<g;k+=4){let a=P(k,0,0),c=P(k+1,0,0),d=P(k+1,g,0),e=P(k,g,0);x.beginPath();x.moveTo(...a);x.lineTo(...c);x.lineTo(...d);x.lineTo(...e);x.fill();a=P(0,k,0);c=P(g,k,0);d=P(g,k+1,0);e=P(0,k+1,0);x.beginPath();x.moveTo(...a);x.lineTo(...c);x.lineTo(...d);x.lineTo(...e);x.fill()}
 const own=S.hubs[i],bz=S.biz.filter(z=>z.c===i),bl=(S.bld[i]||{lvl:1}).lvl;
 const box=(gx,gy,hh,c1,c2,c3,win)=>{const t=[P(gx,gy,hh),P(gx+1,gy,hh),P(gx+1,gy+1,hh),P(gx,gy+1,hh)],l=[P(gx,gy+1,0),P(gx+1,gy+1,0),P(gx+1,gy+1,hh),P(gx,gy+1,hh)],rr=[P(gx+1,gy,0),P(gx+1,gy+1,0),P(gx+1,gy+1,hh),P(gx+1,gy,hh)];
  [[l,c2],[rr,c3],[t,c1]].forEach(([q,c])=>{x.fillStyle=c;x.beginPath();x.moveTo(...q[0]);q.slice(1).forEach(p=>x.lineTo(...p));x.closePath();x.fill()});
  if(win&&night>.35){x.fillStyle='rgba(255,220,130,.8)';for(let z=.5;z<hh-.3;z+=.8){const p=P(gx+.5,gy+1,z);x.fillRect(p[0]-s*.25,p[1],s*.15,s*.12);x.fillRect(p[0]+s*.05,p[1]+s*.05,s*.15,s*.12)}}};
 const special={};if(own){special['5_5']=['office',2+bl*1.2];if(S.wh[i])special['6_5']=['wh',1.5];bz.forEach((z,k)=>{special[[1,2,3,9,10,11,6,7][k%8]+'_'+[1,2,9,10,6,7,1,2][k%8]]=['biz',1.5,z]})}
 b.slice().sort((p,q)=>(p[0]+p[1])-(q[0]+q[1])).forEach(([gx,gy,hh,r])=>{const sp=special[gx+'_'+gy];
  if(sp&&sp[0]==='office'){box(gx,gy,sp[1],S.logo.col,'#2a4f5c','#3b6b7a',1);const p=P(gx+.5,gy+.5,sp[1]+.6);x.font=Math.round(s*.9)+'px system-ui';x.textAlign='center';x.fillText(S.logo.ic,p[0],p[1]);return}
  if(sp&&sp[0]==='wh'){box(gx,gy,sp[1],'#a3a3a3','#6b6b6b','#858585',0);return}
  if(sp&&sp[0]==='biz'){box(gx,gy,sp[1],'#facc15','#a16207','#ca8a04',1);const p=P(gx+.5,gy+.5,sp[1]+.6);x.font=Math.round(s*.8)+'px system-ui';x.textAlign='center';x.fillText(BIZ[sp[2].k][1],p[0],p[1]);return}
  const c=r<.33?['#64748b','#334155','#475569']:r<.66?['#78716c','#44403c','#57534e']:['#6b8e9e','#3b5560','#4b6a76'];box(gx,gy,hh,c[0],c[1],c[2],1)});
 // trafik
 const n=Math.min(40,6+S.veh.filter(v=>v.city===i&&v.st!=='move').length*2+S.veh.filter(v=>v.st==='parcel'&&v.city===i).length*3),t=ts/1000;x.textAlign='center';
 for(let k=0;k<n;k++){const lane=(k%3)*4,dir=k%2,ph=((t*(.08+(k%5)*.02)+k*.37)%1)*g;const gx=dir?lane+.5:ph,gy=dir?ph:lane+.5,p=P(gx,gy,.05);
  const mine=k<S.veh.filter(v=>v.city===i).length*2;x.fillStyle=mine?S.logo.col:['#e5e7eb','#ef4444','#3b82f6','#22c55e'][k%4];x.fillRect(p[0]-s*.18,p[1]-s*.1,s*.36,s*.2);if(night>.4){x.fillStyle='rgba(255,240,180,.9)';x.fillRect(p[0]+s*.15,p[1]-s*.05,s*.06,s*.06)}}
 x.fillStyle='rgba(255,255,255,.85)';x.font='11px system-ui';x.textAlign='left';x.fillText(tx(own?'🏢 Ofisin · 🏭 Depo · 🟨 İşletmelerin · renkli araçlar senin filon':'Bu şehirde şuben yok'),8,h-8)}
const _loop2=loop;loop=function(ts){if(cur==='cityview'&&S)dirty=false;_loop2(ts);if(S&&cur==='cityview')drawCity(ts)};

// ====================== EKRANLAR ======================
SCR.biz=()=>{const f=sub.f||'mine',T=`<div class="tabs">${[['mine','🏪 İşletmelerim'],['new','➕ Yeni aç'],['gsm','📱 GSM'],['cargo','📦 Kargo şirketi'],['build','🏗️ İnşaat'],['fran','🏷️ Franchise']].map(t=>`<b class="${f===t[0]?'on':''}" onclick="go('biz',{f:'${t[0]}'})">${t[1]}</b>`).join('')}</div>`;
 if(f==='new')return T+`<div class="grid g3">${Object.keys(BIZ).map(k=>{const t=BIZ[k];return `<div class="vc" onclick="bizNewDlg('${k}')"><div class="hd"><div class="em" style="font-size:26px">${t[1]}</div><div class="t"><b>${t[0]}</b><span>~${fc(t[2])} · marj %${Math.round(t[3]*100)} · ${t[4]} personel</span></div></div></div>`}).join('')}</div>`;
 if(f==='gsm')return T+`<div class="card mu" style="margin-bottom:8px">📱 Bir ülkede GSM lisansı al, şehirlere baz istasyonu kur, tarifeni belirle. Abone sayısı kapsama, fiyat ve itibara göre büyür.</div>`+myCountries().map(cc=>S.gsm[cc]?`<div class="li" onclick="gsmDlg('${cc}')"><div class="f"><b>${CTRY[cc][1]} ${S.gsm[cc].b}</b><span>${fn(S.gsm[cc].subs)} abone · toplam ${fc(S.gsm[cc].tot||0)}</span></div><span>›</span></div>`:`<div class="li"><div class="f"><b>${CTRY[cc][1]} ${CTRY[cc][0]}</b><span>Lisans ${fc(gsmLic(cc))}</span></div><span class="btn sm ${S.cash<gsmLic(cc)?'dis':''}" onclick="gsmBuy('${cc}')">Lisans al</span></div>`).join('');
 if(f==='cargo')return T+`<div class="card mu" style="margin-bottom:8px">📦 Kendi kargo markanı kur, şehirlere kargo şubesi aç. Kurye araçların gönderi maliyetini düşürür.</div>`+myCountries().map(cc=>S.kargo[cc]?`<div class="li" onclick="cargoDlg('${cc}')"><div class="f"><b>${CTRY[cc][1]} ${S.kargo[cc].b}</b><span>${Object.keys(S.kargo[cc].br).length} şube · toplam ${fc(S.kargo[cc].tot||0)}</span></div><span>›</span></div>`:`<div class="li"><div class="f"><b>${CTRY[cc][1]} ${CTRY[cc][0]}</b><span>Marka kuruluşu ${fc(2e6*(.5+.5*incF(cc)))}</span></div><span class="btn sm" onclick="cargoBuy('${cc}')">Kur</span></div>`).join('');
 if(f==='build'){const cs=S.cst;if(!cs.on)return T+`<div class="card">🏗️ İnşaat şirketi kurarak konut, AVM, otel ve ofis kulesi yapabilir, kamu ihalelerine girebilirsin.<br><br><span class="btn ${S.cash<5e6?'dis':''}" onclick="if(S.cash>=5e6){capex(5e6);S.cst.on=1;log('🏗️ İnşaat şirketi kuruldu!','a');render()}">İnşaat şirketi kur (5 M $)</span></div>`;
  return T+`<h2>Kendi projelerin</h2><div class="row" style="flex-wrap:wrap">${['konut','avm','otel','ofis'].map(k=>`<span class="btn s" onclick="projDlg('${k}')">${PROJT[k][1]} ${PROJT[k][0]}</span>`).join('')}</div>
  <div class="grid g2" style="margin-top:6px">${cs.proj.map(p=>`<div class="vc"><b>${PROJT[p.k][1]} ${PROJT[p.k][0]} · ${C(p.c).n}</b><div class="row"><div class="bar g" style="flex:1"><i style="width:${p.prog*100}%"></i></div><span>%${Math.round(p.prog*100)}</span></div><span class="mu">${p.done?(p.units!==undefined?'Satılan daire '+(p.sold||0)+'/200':'Tamamlandı'):'Harcanan '+fc(p.paid)+' / '+fc(p.cost)}${p.val?' · hakediş '+fc(p.val):''}</span></div>`).join('')||'<div class="mu">Proje yok</div>'}</div>
  <h2>🏛️ Kamu ihaleleri</h2>${cs.ten.map(t=>`<div class="vc"><b>${PROJT[t.k][1]} ${PROJT[t.k][0]} · ${flg(t.c)} ${C(t.c).n}</b><span class="mu">Tahmini maliyet ${fc(t.cost)} · bütçe ${fc(t.val)} · kapanış ${t.close-S.day} gün${t.bid?' · teklifin '+fc(t.bid):''}</span><div class="row">${[1,.95,.9,.85].map(x=>`<span class="btn sm ${t.bid?'s':''}" onclick="ptBid(${t.id},${x})">%${x*100}</span>`).join('')}</div></div>`).join('')||'<div class="mu">Şu an kamu ihalesi yok.</div>'}`}
 if(f==='fran')return T+`<div class="card mu" style="margin-bottom:8px">🏷️ Aynı türden en az 3 işletmen varsa markanı franchise olarak verebilirsin: tek seferlik ücret + aylık telif. Franchise sayısı arttıkça skandal riski de artar.</div>`+Object.keys(BIZ).map(k=>{const own=S.biz.filter(b=>b.k===k).length,f2=S.fran[k]||{n:0},fee=BIZ[k][2]*.3;
  return `<div class="li"><div class="f"><b>${BIZ[k][1]} ${BIZ[k][0]}</b><span>${own} işletme · ${f2.n} franchise · telif ${fc(BIZ[k][2]*.0035*.05*30)}/ay/adet</span></div><span class="btn sm ${own<3?'dis':''}" onclick="giveFran('${k}')">+1 franchise (+${fc(fee)})</span></div>`}).join('');
 return T+`<div class="grid g4" style="margin-bottom:8px"><div class="card"><div class="lbl">İşletme</div><b style="font-size:18px">${S.biz.length}</b></div><div class="card"><div class="lbl">Dünkü kâr</div><b style="font-size:16px">${fc(S.biz.reduce((s,b)=>s+(b.h[b.h.length-1]||0),0))}</b></div><div class="card"><div class="lbl">Toplam kâr</div><b style="font-size:16px">${fc(S.tot.biz||0)}</b></div><div class="card"><div class="lbl">Çalışan</div><b style="font-size:16px">${fn(S.biz.reduce((s,b)=>s+bizCalc(b).staff,0))}</b></div></div>
 <div class="grid g3">${S.biz.map(b=>`<div class="vc" onclick="bizDlg(${b.id})"><div class="hd"><div class="em" style="font-size:24px">${BIZ[b.k][1]}</div><div class="t"><b>${BIZ[b.k][0]}</b><span>${flg(b.c)} ${C(b.c).n} · Sv ${b.lvl} · ${'★'.repeat(b.q)}</span></div></div><div class="row"><span class="${(b.h[b.h.length-1]||0)>=0?'up':'dn'}" style="flex:1">${fc(b.h[b.h.length-1]||0)}/gün</span><span class="mu">😊 ${Math.round(b.sat)}</span></div></div>`).join('')||`<div class="empty">Henüz işletmen yok.<br><br><span class="btn" onclick="go('biz',{f:'new'})">➕ İşletme aç</span></div>`}</div>`};
function giveFran(k){if(S.biz.filter(b=>b.k===k).length<3)return;const f=S.fran[k]=S.fran[k]||{n:0};f.n++;earn(BIZ[k][2]*.3);log('🏷️ '+BIZ[k][0]+' franchise\'ı verildi ('+f.n+'. bayi).','a');render()}

SCR.pol=()=>{const p=S.pol,gov=govParty(),dl=p.next-S.day;
 if(p.party<0)return `<div class="card">🏛️ Siyasete girmek için bir partiye katıl ya da kendi partini kur (5 M $). Milletvekili olursan yasalara oy verir, nüfuz kazanır, bakan bile olabilirsin. Siyaset ticaretini etkiler — ama skandal riskini de unutma.</div>
 <h2>Partiler</h2><div class="grid g2">${PARTY.map((x,i)=>`<div class="li"><div class="f"><b>${x[1]} ${x[0]}</b><span>Anket %${p.pp[i].toFixed(1)}${i===gov?' · iktidar':''}</span></div><span class="btn sm" onclick="joinParty(${i},0)">Katıl</span></div>`).join('')}</div><span class="btn" style="margin-top:8px" onclick="joinParty(0,1)">🟡 Kendi partini kur (5 M $)</span>`;
 const b=p.bill&&BILLS[p.bill.i];
 return `<div class="grid g4"><div class="card"><div class="lbl">Parti</div><b>${PARTY[p.party][1]} ${PARTY[p.party][0]}</b></div><div class="card"><div class="lbl">Durum</div><b>${p.min?'🏛️ Ulaştırma Bakanı':p.mp?'Milletvekili':p.cand?'Aday':'Üye'}</b></div><div class="card"><div class="lbl">Nüfuz</div><b style="font-size:18px">${p.inf}</b></div><div class="card"><div class="lbl">Seçmen desteği</div><b style="font-size:18px">${Math.round(p.vp)}</b></div></div>
 <h2>🗳️ Seçim · ${dl} gün kaldı</h2><div class="card">${p.cand?`Tahmini oy oranı: <b class="gd">~%${Math.round(voteShare())}</b> (kazanmak için %35). Kampanya gücü ${p.camp.toFixed(1)}/15
 <div class="row" style="flex-wrap:wrap;margin-top:6px"><span class="btn sm" onclick="campaign('rally')">📢 Miting 200 B $</span><span class="btn sm" onclick="campaign('tv')">📺 TV reklamı 2 M $</span><span class="btn sm" onclick="campaign('social')">📱 Sosyal medya 300 B $</span><span class="btn sm s" onclick="campaign('door')">🚪 Kapı kapı 80 B $</span></div>`
 :`<span class="btn ${S.cash<250e3?'dis':''}" onclick="candidacy()">📝 Milletvekili adayı ol (250 B $)</span>`}<div class="mu" style="font-size:11px;margin-top:4px">Oyunu etkileyenler: partinin anketi, itibarın, verdiğin istihdam (${fn(S.crew.length+S.biz.reduce((s,b)=>s+bizCalc(b).staff,0))} kişi), kampanya ve seçmen desteği.</div></div>
 ${p.offer?`<div class="card" style="border-color:var(--gd);margin-top:8px">📞 Ulaştırma Bakanlığı teklif edildi! Kamu ihaleleri ve projelerde avantaj, ama çıkar çatışması skandal riski.<div class="row"><span class="btn g" onclick="S.pol.min=1;S.pol.offer=0;addTL('🏛️ Ulaştırma Bakanı oldun');render()">Kabul et</span><span class="btn s" onclick="S.pol.offer=0;S.rep=cl(S.rep+3,0,100);render()">Reddet (itibar +3)</span></div></div>`:''}
 <h2>🏛️ Meclis</h2>${p.mp?(b?`<div class="card"><b>${b[1]} ${b[0]}</b><div class="mu">Oylama ${p.bill.d-S.day} gün sonra. Seçmen etkisi: ${b[3]>0?'popüler':'tepki çeker'} · iş dünyası: ${b[4]>0?'olumlu':'olumsuz'}</div>
 <div class="row"><span class="btn sm ${p.bill.v===1?'g':'s'}" onclick="voteBill(1)">✅ Evet</span><span class="btn sm ${p.bill.v===-1?'r':'s'}" onclick="voteBill(-1)">❌ Hayır</span><span class="btn sm ${p.inf<15?'dis':''}" onclick="lobbyBill()">🤝 Nüfuz kullan (15)</span></div></div>`:'<div class="mu">Şu an oylanan yasa yok.</div>')+`<div class="mu" style="margin-top:4px">Milletvekili maaşı 8 B $/ay · her ay nüfuz kazanırsın.</div>`:'<div class="mu">Mecliste söz hakkı için milletvekili seçilmelisin.</div>'}
 <h2>📊 Anketler</h2>${PARTY.map((x,i)=>`<div class="row" style="font-size:12px"><span style="width:150px">${x[1]} ${x[0]}</span><div class="bar g" style="flex:1"><i style="width:${p.pp[i]/60*100}%"></i></div><b style="width:50px;text-align:right">%${p.pp[i].toFixed(1)}</b></div>`).join('')}
 <h2>🤝 Lobi faaliyetleri</h2><div class="grid g3">${myCountries().map(cc=>`<div class="li"><div class="f"><b>${CTRY[cc][1]} ${CTRY[cc][0]}</b><span>Vergi indirimi için · %15 skandal riski</span></div><span class="btn sm" onclick="lobby('${cc}')">${fc(2e6*(.5+.5*incF(cc)))}</span></div>`).join('')}</div>`};

SCR.law=()=>`<div class="card mu" style="margin-bottom:8px">⚖️ Kazalar, gecikmeler, baskınlar ve skandallar dava açılmasına yol açabilir. Uzlaşabilir ya da mahkemeye gidebilirsin. Kazanma şansın: <b class="gd">%${Math.round(caseWin()*100)}</b> (hukuk departmanı ve avukat artırır).</div>
 <div class="row"><span class="btn ${S.lawyer?'r':'g'}" onclick="S.lawyer=S.lawyer?0:1;render()">${S.lawyer?'Avukatlık bürosunu bırak':'👨‍⚖️ Avukatlık bürosuyla anlaş (60 B $/ay)'}</span></div>
 <h2>Açık davalar <small>· ${S.cases.length}</small></h2>${S.cases.map(k=>`<div class="li"><div class="f"><b>${k.t}</b><span>${k.opp} · ${fc(k.amt)}${k.d?' · duruşma '+(k.d-S.day)+' gün sonra':''}</span></div>${k.d?'<span class="tag y">Mahkemede</span>':`<span class="btn sm s" onclick="settleCase(${k.id})">Uzlaş ${fc(k.amt*.6)}</span><span class="btn sm" onclick="courtCase(${k.id})">Mahkemeye git</span>`}</div>`).join('')||'<div class="mu">Dava yok.</div>'}
 <h2>🔎 Kaza soruşturmaları</h2>${S.inv.map(x=>`<div class="li"><div class="f"><b>${x.n}</b><span>Sonuç ${x.d-S.day} gün sonra</span></div></div>`).join('')||'<div class="mu">Soruşturma yok.</div>'}`;

SCR.fairs=()=>{const f=fairNow(),d=S.day%360,att=f&&S.fairD===S.day-d+f[0];
 return `<h2>🎪 Uluslararası fuarlar</h2>${f?`<div class="card" style="border-color:var(--gd)"><b>${f[2]} şu an açık! (${f[1]})</b><div class="mu">Katılırsan VIP teklifler, müşteri sadakati ve itibar kazanırsın.</div>${att?'<span class="tag a">Katıldın</span>':`<div class="row">${[['Küçük stant',100e3],['Orta stant',400e3],['Dev stant',1.5e6]].map((x,i)=>`<span class="btn sm ${S.cash<x[1]?'dis':''}" onclick="attendFair(${i})">${x[0]} ${fc(x[1])}</span>`).join('')}</div>`}</div>`:''}
 <div class="log" style="margin-top:6px">${FAIRS.map(x=>{let k=x[0]-d;if(k<0)k+=360;return `<div class="${k<6&&k>=0&&f===x?'a':''}">📅 ${x[2]} · ${x[1]} · ${k===0||(f===x)?'şimdi':k+' gün sonra'}</div>`}).join('')}</div>
 <h2>🤝 Ülke ilişkileri</h2><div class="mu">İlişkisi iyi olan (+60 üstü) ülkeler arası taşımada gümrük alınmaz; çok kötüleşen (-70 altı) ilişkiler ambargoya dönüşebilir. Haritadaki 🤝 düğmesiyle çizgileri görebilirsin.</div>
 <table class="t"><tr><th>ÜLKELER</th><th>İLİŞKİ</th></tr>${RELC.flatMap((a,i)=>RELC.slice(i+1).map(b=>[a,b])).filter(([a,b])=>myCountries().includes(a)||myCountries().includes(b)).sort((p,q)=>relOf(...p)-relOf(...q)).slice(0,30).map(([a,b])=>{const r=Math.round(relOf(a,b));return `<tr><td>${CTRY[a][1]} ${CTRY[a][0]} – ${CTRY[b][1]} ${CTRY[b][0]}</td><td><b class="${r>=0?'up':'dn'}">${r>0?'+':''}${r}</b>${r>60?' · gümrüksüz':''}${r<-60?' · ⚠️ gergin':''}</td></tr>`}).join('')}</table>`};

SCR.ctr=()=>`<div class="card mu" style="margin-bottom:8px">🧊 Gemiyle taşınan her sözleşme bir konteyner numarası alır. Yükleme, kanal geçişi, liman kuyruğu ve teslimat kaydedilir.</div>
 <div class="row" style="flex-wrap:wrap;margin-bottom:6px"><span class="btn sm ${S.escort?'':'s'}" onclick="S.escort=S.escort?0:1;render()">🛡️ Riskli rotalarda güvenlik eskortu: ${S.escort?'Açık':'Kapalı'}</span><span class="btn sm ${S.prio?'':'s'}" onclick="S.prio=S.prio?0:1;render()">⚡ Liman kuyruğunda öncelik satın al: ${S.prio?'Açık':'Kapalı'}</span><span class="btn sm ${OPT.docs?'':'s'}" onclick="OPT.docs=OPT.docs?0:1;saveOpt();render()">📋 Gümrük evrakını elle hazırla: ${OPT.docs?'Açık':'Kapalı'}</span></div>
 ${S.ctr.map(t=>`<div class="vc"><b>🧊 ${t.id}</b><span class="mu">${t.cargo} · ${C(t.o).n} → ${C(t.d).n}</span><div class="log">${t.ev.map(e=>`<div><span class="mu">Gün ${e.d}</span> · ${e.t}</div>`).join('')}</div></div>`).join('')||'<div class="empty">Henüz gemi konteyneri yok.</div>'}`;

const BADGES=[['del','📦','Teslimat',()=>S.tot.del,[10,100,1000]],['cty','🌍','Ülkeler',()=>myCountries().length,[3,10,25]],['fleet','🚚','Filo',()=>S.veh.length,[10,50,200]],['biz','🏪','İşletmeler',()=>S.biz.length,[1,10,50]],
 ['mars','🚀','Mars seferi',()=>S.tot2.dc.rocket||0,[1,10,50]],['elec','🗳️','Seçim zaferi',()=>S.tot.elec||0,[1,2,3]],['leg','🏆','Efsane araç',()=>S.veh.filter(v=>v.legend).length,[1,5,20]],['fair','🎪','Fuar',()=>S.tot.fair||0,[1,5,15]],
 ['ptend','🏛️','Kamu ihalesi',()=>S.tot.ptend||0,[1,5,20]],['gsm','📱','GSM abone',()=>Object.values(S.gsm).reduce((s,g)=>s+g.subs,0),[1e5,1e6,1e7]],['docs','📋','Kusursuz evrak',()=>S.tot.docs||0,[5,50,200]],['bld','🏙️','Ofis seviyeleri',()=>Object.values(S.bld).reduce((s,b)=>s+b.lvl,0),[10,40,100]]];
SCR.badges=()=>{let got=0;const h=BADGES.map(b=>{const v=b[3](),t=b[4].filter(x=>v>=x).length;got+=t;return `<div class="vc" style="align-items:center;text-align:center"><div style="font-size:34px;filter:${t?'none':'grayscale(1) opacity(.4)'}">${b[1]}</div><b>${b[2]}</b>
 <div>${['🥉','🥈','🥇'].map((m,i)=>`<span style="font-size:20px;opacity:${i<t?1:.2}">${m}</span>`).join('')}</div><span class="mu" style="font-size:11px">${fn(v)} / ${fn(b[4][Math.min(t,2)])}</span></div>`}).join('');
 return `<div class="card" style="margin-bottom:8px">🎖️ Rozet koleksiyonun: <b class="gd">${got}/${BADGES.length*3}</b> · Başarımlar ${Object.keys(S.ach).length}/${ACH.length}</div><div class="grid g4">${h}</div>`};

// ====================== ARKADAŞLARLA YARIŞ & ÇEVRİMİÇİ ======================
function b64(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
function unb64(t){return JSON.parse(decodeURIComponent(escape(atob(t.trim()))))}
const chk=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%9973;
let CHC=null;function chalCode(){return CHC||(CHC=b64({t:'ch',seed:Math.floor(Math.random()*1e9),dif:S?S.dif:'normal'}))}
function startChal(code,slot){try{const o=unb64(code);if(o.t!=='ch')throw 0;closeM();ND.name=ND.name||'YARIŞMACI';newGame(ND.name.toLocaleUpperCase('tr-TR'),slot,'blitz',o.dif||'normal');S.seed=o.seed;R=rng(o.seed);S.chSeed=o.seed;save();go('home');toast('🏁 Meydan okuma başladı! 60 gün')}catch(e){toast('Geçersiz kod')}}
function resultCode(){const r={t:'rs',n:S.name,s:Math.round(netWorth()),d:S.day,seed:S.chSeed||0,lv:level()};r.k=chk(r.n+r.s+r.d+r.seed);return b64(r)}
function addFriend(code){try{const o=unb64(code);if(o.t!=='rs'||o.k!==chk(o.n+o.s+o.d+o.seed))throw 0;OPT.friends=(OPT.friends||[]).filter(f=>!(f.n===o.n&&f.seed===o.seed)).concat(o);saveOpt();toast('🏆 '+o.n+' tabloya eklendi');render()}catch(e){toast('Geçersiz sonuç kodu')}}
async function realFx(silent){try{const r=await fetch('https://open.er-api.com/v6/latest/USD');const j=await r.json();if(!j.rates)throw 0;let n=0;for(const k in S.rate){if(j.rates[k]){S.rate[k]=j.rates[k];n++}}S.realfx=new Date().toISOString().slice(0,10);
 log('🌐 Gerçek döviz kurları yüklendi ('+n+' para birimi, '+S.realfx+').','a');if(!silent)toast('🌐 '+n+' gerçek kur yüklendi');render()}catch(e){if(!silent)toast('İnternet bağlantısı yok veya servis yanıt vermedi')}}
SCR.friends=()=>{const mine=[1,2,3].map(n=>slotInfo(n)).filter(x=>x).map(x=>({n:x.name+' (sen)',s:Math.round(x.cash!=null?x.cash:(x.usd||0)),d:x.day,me:1}));const all=mine.concat((OPT.friends||[]).map(f=>({n:f.n,s:f.s,d:f.d,seed:f.seed}))).sort((a,b)=>b.s-a.s);
 return `<div class="card mu" style="margin-bottom:8px">🌐 Gerçek zamanlı çok oyunculu ve çevrimiçi liderlik tablosu için bir sunucu gerekir. Bunun yerine: aynı tohumla (aynı başlangıç dünyası) arkadaşınla 60 günlük yarış yapabilir, sonuç kodlarını paylaşıp karşılaştırabilirsin.</div>
 <h2>🏁 Arkadaşına meydan oku</h2><div class="card"><div class="row"><input id="chc" readonly value="${chalCode()}"><span class="btn s sm" onclick="copyTxt('chc')">📋</span><span class="btn sm g" onclick="try{Android.share('Lojistik İmparatorluğu meydan okuma kodum: '+document.getElementById('chc').value)}catch(e){copyTxt('chc')}">📤</span></div>
 <div class="row" style="margin-top:6px"><input id="chin" placeholder="Arkadaşının meydan okuma kodu"><span class="btn sm" onclick="startChal(document.getElementById('chin').value,3)">Kayıt 3'te başla</span></div><div class="mu" style="font-size:11px">Meydan okuma Kayıt 3'ün üzerine yazar.</div></div>
 <h2>📤 Sonucunu paylaş</h2><div class="card"><div class="row"><input id="rsc" readonly value="${resultCode()}"><span class="btn s sm" onclick="copyTxt('rsc')">📋</span></div><div class="row" style="margin-top:6px"><input id="rsin" placeholder="Arkadaşının sonuç kodu"><span class="btn sm" onclick="addFriend(document.getElementById('rsin').value)">Tabloya ekle</span></div></div>
 <h2>🏆 Liderlik tablosu</h2><table class="t"><tr><th>#</th><th>OYUNCU</th><th>SKOR</th><th>GÜN</th></tr>${all.map((r,i)=>`<tr style="${r.me?'color:var(--gd)':''}"><td>${i+1}</td><td>${esc(r.n)}</td><td>${fc(r.s)}</td><td>${r.d+1}</td></tr>`).join('')}</table>
 <h2>💱 Gerçek dünya verileri</h2><div class="card">Döviz kurlarını internetten gerçek değerleriyle güncelle${S.realfx?' (son: '+S.realfx+')':''}. <span class="mu">Ücretsiz ve anahtarsız bir gerçek zamanlı petrol fiyatı servisi olmadığı için yakıt endeksi oyun içinde hesaplanır.</span>
 <div class="row" style="margin-top:6px"><span class="btn g" onclick="realFx()">🌐 Gerçek kurları çek</span><label class="row"><input type="checkbox" style="width:auto" ${OPT.autofx?'checked':''} onchange="OPT.autofx=this.checked?1:0;saveOpt()"> Her açılışta otomatik</label></div></div>`};

// ====================== YOLCU MEMNUNİYETİ (hatlar ekranı) ======================
const REVW={hi:['Zamanında ve konforlu!','Personel çok ilgiliydi.','Fiyatına göre harika.','Tekrar tercih ederim.'],lo:['Yine rötar yaptı…','Koltuklar eskimiş.','Bilet çok pahalı!','Klima çalışmıyordu.']};
const _lines=SCR.lines;SCR.lines=()=>{const ps=['bus','ferry','pax'].filter(k=>S.veh.some(v=>M[v.m].cat===k));return _lines()+(ps.length?`<h2>⭐ Yolcu memnuniyeti</h2><div class="grid g3">${ps.map(k=>{const s=S.psat[k],st=Math.round(s/20);const rv=s>=60?REVW.hi:REVW.lo;
 return `<div class="vc"><b>${CATS[k].ic} ${CATS[k].n}: ${'★'.repeat(st)}${'☆'.repeat(5-st)} (${Math.round(s)})</b>${[0,1].map(j=>`<span class="mu" style="font-size:11px">💬 "${rv[(S.day+j)%rv.length]}"</span>`).join('')}<span class="mu" style="font-size:11px">Doluluğu etkiler. Rötar, eski araç ve yüksek fiyat düşürür.</span></div>`}).join('')}</div>`:'')};

// ====================== BAŞARIMLAR ======================
ACH.push(['biz1','🏪','Girişimci','İlk işletmeni aç',()=>S.biz.length>=1,300e3],['biz10','🏬','Holding','10 işletmeye ulaş',()=>S.biz.length>=10,5e6],['mp1','🏛️','Milletvekili','Milletvekili seçil',()=>!!S.pol.mp,5e6],
 ['min1','🎩','Bakan','Bakan ol',()=>!!S.pol.min,20e6],['gsm1','📱','Operatör','GSM şirketi kur',()=>Object.keys(S.gsm).length>0,10e6],['cst1','🏗️','Müteahhit','İlk inşaat projeni bitir',()=>S.cst.proj.some(p=>p.done),5e6],
 ['leg1','🏆','Efsane','Bir aracı efsane yap',()=>S.veh.some(v=>v.legend),2e6],['fair1','🎪','Fuarcı','Bir fuara katıl',()=>(S.tot.fair||0)>0,500e3]);
