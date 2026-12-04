'use strict';
// ====================== MENÜ ======================
NAV.splice(NAV.findIndex(x=>x[0]==='hubs')+1,0,['world','🌍','Dünya'],['office','🏙️','Ofisler']);
NAV.push(['more','☰','Daha']);
drawTop=function(){if(!S)return;const lv=level(),p=(S.xp-lvlXp(lv))/(lvlXp(lv+1)-lvlXp(lv)),se=season(),y=yearNow();
 const h=`<div class="co"><b>${S.logo.ic} ${esc(S.name)}</b><small>● Sv ${lv} · %${Math.floor(p*100)} · ⭐ ${Math.round(S.rep)} · ${rating()} · ${ECO[S.eco.i][0]} · ${S.veh.length} araç</small></div>
 <div class="pill ${S.cash<0?'red':''}">💰 ${fc(S.cash)}</div>
 <div class="pill">${se[1]} ${S.day%30+1} ${MONTHS[Math.floor(S.day/30)%12]} ${y} · ${OPT.lang==='en'?DAYS[S.day%7]:DAYS[S.day%7].slice(0,3)}${S.realtime?' ⏱':''}</div>
 <div class="spd">${(S.iron?[1,2,4]:[0,1,2,4]).map(s=>`<b class="${S.speed===s?'on':''}" onclick="setSpd(${s})">${s?s+'x':'II'}</b>`).join('')}</div>
 <button class="ib" onclick="searchDlg()">🔍</button><button class="ib" onclick="go('notif')">🔔</button><button class="ib" onclick="settings()">⚙️</button>`;if(h!==topCache){topCache=h;document.getElementById('top').innerHTML=tx(h)}};
vstatus=function(v){if(v.st==='parcel')return `<span class="tag a">📦 Şehir içi dağıtım · ${C(v.city).n}</span>`;if(v.st==='rented')return `<span class="tag b">🔑 Kirada · ${fd(v.until-S.t)}</span>`;
 if(v.st==='deliv')return `<span class="tag b">Teslimat · ${fd(v.until-S.t)}</span>`;if(v.st==='idle')return `<span class="tag">Boşta · ${C(v.city).n}${v.ai?' · 🤖':''}${v.ret?' · ↩️':''}</span>`;
 if(v.st==='wait')return `<span class="tag r">⏸ Bekliyor · ${C(v.city).n}</span>`;if(v.st==='rest')return `<span class="tag b">😴 Mola · ${C(v.city).n}</span>`;
 const L=v.leg;return `<span class="tag ${L.con?'y':L.line?'a':'b'}">${L.con?'Sözleşme':L.line?'Hat':L.tr?'Sevkiyat':'Boş sefer'}${L.ex&&L.ex.length?' +'+L.ex.length:''} · ${C(L.a).n} → ${C(L.b).n}</span>`};
const _render=render;render=function(){if(!S)return;document.body.classList.toggle('cb',!!OPT.cb);document.body.style.zoom=OPT.fs||1;_render()};
function bodyAdd(h){document.getElementById('mbd').insertAdjacentHTML('beforeend',tx(h))}

// ====================== ARAÇ DETAYI EKLERİ ======================
const _vinfo=vinfo;
vinfo=function(id){_vinfo(id);const v=S.veh.find(x=>x.id===id);if(!v)return;const m=M[v.m],c=CATS[m.cat],cr=crewOf(v);
 let h=`<div class="row" style="flex-wrap:wrap;gap:4px">${cr?`<span class="chip">${TRAITS[cr.tr][1]} ${TRAITS[cr.tr][0]}</span><span class="chip">🎂 ${cr.age} yaş</span>${cr.inj>S.day?`<span class="chip">🚑 ${cr.inj-S.day} gün yaralı</span>`:''}`:''}<span class="chip">📅 Model yılı ${modelYear(m)} · ${(v.up.gen||0)+1}. nesil</span>${v.lease?`<span class="chip">📄 Leasing ${v.lease.left} ay · ${fc(v.lease.m)}/ay</span>`:''}</div><div class="row" style="flex-wrap:wrap">`;
 if(c.city){h+=v.st==='parcel'?`<span class="btn s" onclick="setParcel(${id},0)">⏹ Dağıtımı durdur</span>`:v.st==='idle'&&S.hubs[v.city]?`<span class="btn g" onclick="setParcel(${id},1)">📦 ${C(v.city).n} şehir içi dağıtımına ata</span>`:'<span class="mu">Kurye araçları şube olan şehirde dağıtım yapar.</span>'}
 else if(!c.pax)h+=`<span class="btn sm ${v.ret?'':'s'}" onclick="S.veh.find(x=>x.id===${id}).ret=${v.ret?0:1};vinfo(${id})">↩️ Dönüş yükü ara: ${v.ret?'Açık':'Kapalı'}</span>`;
 if(v.st==='idle'&&!v.lease)h+=`<span class="btn sm s" onclick="rentOut(${id})">🔑 15 gün kiraya ver (+${fc(m.price*.0008)}/gün)</span>`;
 if(v.lease)h+=`<span class="btn sm" onclick="payLease(${id})">📄 Leasing'i kapat (${fc(v.lease.left*v.lease.m*.8)})</span>`;
 bodyAdd(h+'</div>')};
function setParcel(id,on){const v=S.veh.find(x=>x.id===id);v.st=on?'parcel':'idle';closeM();render()}
function rentOut(id){const v=S.veh.find(x=>x.id===id);if(v.st!=='idle')return;v.st='rented';v.until=S.t+15;v.ai=0;toast('🔑 Kiraya verildi');closeM();render()}
function payLease(id){const v=S.veh.find(x=>x.id===id),c=v.lease.left*v.lease.m*.8;if(S.cash<c)return toast('Yetersiz bakiye');S.cash-=c;delete v.lease;toast('📄 Leasing kapatıldı');vinfo(id)}

// ====================== GALERİ EKLERİ ======================
let CMP=[];
const _buyDlg=buyDlg;
buyDlg=function(mid){const m=M[mid];if(modelLocked(m)){openM('🔒 '+m.name,`<div>Bu model ${modelYear(m)} yılında piyasaya çıkacak. Şu an yıl ${yearNow()}.</div>`);return}
 _buyDlg(mid);const ok=Object.keys(S.hubs).map(Number).filter(h=>hubOk(m.cat,h));if(!ok.length)return;const lm=Math.round(m.price*.03);
 bodyAdd(`<div class="mu">Model yılı ${modelYear(m)} · ${(S.gen[mid]||0)+1}. nesil</div><b>Toplu alım ve leasing</b>`+ok.map(h=>`<div class="li"><div class="f"><b>🏢 ${C(h).n}</b><span>${flg(h)} ${fl(m.price,curOf(h))}</span></div><span class="btn sm s" onclick="buyN(${mid},${h},5)">×5</span><span class="btn sm s" onclick="lease(${mid},${h})">📄 Leasing ${fc(lm)}/ay</span></div>`).join('')+
 `<span class="btn s" onclick="cmpAdd(${mid})">⚖️ Karşılaştırmaya ekle (${CMP.length}/2)</span>`)};
function buyN(mid,h,n){for(let i=0;i<n;i++){if(S.cash<M[mid].price)break;buy(mid,h)}}
function lease(mid,h){const m=M[mid];const v=newV(mid,h,{st:'deliv',until:S.t+CATS[m.cat].deliv});v.lease={m:Math.round(m.price*.03),left:36};log('📄 '+m.name+' leasing ile alındı (36 ay).');sfx('buy');closeM();render()}
function cmpAdd(mid){if(!CMP.includes(mid))CMP.push(mid);if(CMP.length>2)CMP.shift();if(CMP.length===2){const [a,b]=CMP.map(i=>M[i]);const row=(n,f,hi)=>{const x=f(a),y=f(b);return `<tr><td class="mu">${n}</td><td class="${(hi?x>y:x<y)?'up':''}">${fn(x)}</td><td class="${(hi?y>x:y<x)?'up':''}">${fn(y)}</td></tr>`};
 openM('⚖️ Karşılaştırma',`<table class="t"><tr><th></th><th>${a.brand} ${a.name}</th><th>${b.brand} ${b.name}</th></tr>${row('Fiyat $',m=>m.price,0)}${row('Kapasite',m=>m.cap,1)}${row('Hız km/s',m=>m.spd,1)}${row('Yakıt L/km ×100',m=>m.fuel*100,0)}${row('Ekip $/gün',m=>m.crewDay,0)}${row('Güvenilirlik %',m=>m.rel*100,1)}${row('Menzil km',m=>m.range,1)}</table>`);CMP=[]}else{toast('⚖️ Bir model daha seç');closeM()}}
const _shop=SCR.shop;SCR.shop=()=>(S.scn==='history'?`<div class="card" style="margin-bottom:9px">📅 Yıl <b class="gd">${yearNow()}</b> — daha yeni modeller yıllar geçtikçe kilidini açar.</div>`:'')+_shop()+(hasT('proto')?`<div class="row" style="margin-top:9px"><span class="btn" onclick="go('design')">🛠️ Kendi araç modelini tasarla</span></div>`:'');
const _buyUsed=buyUsed;buyUsed=function(i){const u=S.used[i];if(u&&u.real!==undefined){u.cond=u.real}_buyUsed(i)};
const _genUsed=genUsed;genUsed=function(){_genUsed();S.used=S.used.filter(u=>!M[u.m].custom&&M[u.m].cat!=='rocket');S.used.forEach(u=>{u.real=R()<.4?Math.max(10,u.cond-ri(10,30)):u.cond})};
function inspect(i){const u=S.used[i],c=Math.round(M[u.m].price*.01);if(S.cash<c)return;S.cash-=c;u.insp=1;toast('🔍 Ekspertiz: gerçek kondisyon %'+u.real);render()}
const _shop2=SCR.shop;SCR.shop=()=>{let h=_shop2();if(sub.c==='used')h+=`<h2>🔍 Ekspertiz</h2><div class="mu">İlan kondisyonu yanıltıcı olabilir. Ekspertiz (fiyatın %1'i) gerçek durumu gösterir.</div><div class="grid g3">${S.used.map((u,i)=>`<div class="li"><div class="f"><b>${M[u.m].name}</b><span>İlan %${u.cond}${u.insp?' · gerçek %'+u.real:''}</span></div>${u.insp?'':`<span class="btn sm s" onclick="inspect(${i})">🔍 ${fc(M[u.m].price*.01)}</span>`}</div>`).join('')}</div>`;return h};

// ====================== SÖZLEŞME EKLERİ (yük birleştirme) ======================
const _conDlg=conDlg;
conDlg=function(id){_conDlg(id);const c=S.con.find(x=>x.id===id);if(!c)return;let h='';
 if(c.smug)h+=`<div class="card" style="border-color:#c5473a">🚔 Kayıt dışı yük: çok kârlı ama %25 gümrük baskını riski (güvenlik birimi azaltır).</div>`;
 if(c.term)h+=`<div class="mu">💳 Ödeme vadesi ${c.term} gün (${c.cur}). Finans ekranından faktoring yapabilirsin.</div>`;
 if(c.aid)h+=`<div class="mu">🆘 İnsani yardım: teslimde itibar +2.</div>`;
 const mv=S.veh.filter(v=>{const m=M[v.m];if(m.cat!==c.cat||(c.eq!=='std'&&v.eq!==c.eq))return false;const L=v.legs.find(l=>l.con&&l.a===c.o&&l.b===c.d);if(!L)return false;
  const used=[L.con].concat(L.ex||[]).reduce((s,i)=>{const k=S.con.find(x=>x.id===i);return s+(k?k.tons:0)},0);return VS(v).cap-used>=c.tons});
 if(mv.length&&c.stg.length===1)h+=`<b>📦 Yük birleştir (aynı rotadaki araca ekle)</b>`+mv.map(v=>`<div class="li"><div class="f"><b>${vname(v)} #${v.id}</b><span>Aynı rotada, boş kapasite var</span></div><span class="btn sm g" onclick="mergeCon(${id},${v.id})">Birleştir</span></div>`).join('');
 if(h)bodyAdd(h)};
function mergeCon(cid,vid){const c=S.con.find(x=>x.id===cid),v=S.veh.find(x=>x.id===vid),L=v.legs.find(l=>l.con&&l.a===c.o&&l.b===c.d);if(!L)return;L.ex=(L.ex||[]).concat(cid);c.st='active';c.v=vid;toast('📦 Yük birleştirildi');closeM();render()}

// ====================== ŞEHİR DETAYI ======================
cityDlg=function(i){if(EDITPICK)return;const c=C(i),own=S.hubs[i],k=ctry(i),vs=S.veh.filter(v=>v.city===i&&v.st!=='move'),cs=openCons().filter(x=>x.o===i),w=wxAt(i),ind=INDC[c.ind]||INDC.Lojistik,b=S.bld[i];
 openM(k[1]+' '+c.n,`<div class="row" style="gap:4px;flex-wrap:wrap"><span class="chip">${k[0]}</span><span class="chip">💱 1 $ = ${rate(k[2]).toFixed(2)} ${k[2]}</span><span class="chip">👥 ${popOf(i).toFixed(1)} M</span><span class="chip">${ind.ic} ${c.ind}</span><span class="chip">✈️</span>${c.port?'<span class="chip">⚓ Liman</span>':''}${c.rail?'<span class="chip">🛤️ Demiryolu</span>':''}${Object.keys(RIVI).filter(r=>RIVI[r].includes(i)).map(r=>`<span class="chip">🛳️ ${r} nehri</span>`).join('')}${w?`<span class="chip">${WX[w.k][1]} ${WX[w.k][0]}</span>`:''}${S.dis[i]>S.day?'<span class="chip">🌋 Afet bölgesi</span>':''}</div>
 <div class="st"><div>Ucuz mallar<b>${ind.c.map(x=>COMS[x][1]).join(' ')||'—'}</b></div><div>Talep gören<b>${ind.d.map(x=>COMS[x][1]).join(' ')||'—'}</b></div><div>Vergi<b>%${((k[7]+(S.taxAdj[c.cc]||0))*100).toFixed(1)}</b></div><div>Birlik<b>${k[8]?UNIONN[k[8]]:'—'}</b></div><div>Merkeze uzaklık<b>${fn(hav(0,i))} km</b></div><div>Yerel kira<b>${fl(c.cost*.012,k[2])}/ay</b></div></div>
 ${own?`<div class="row"><span class="tag y">Senin şuben</span>${b?`<span class="tag">🏢 ${BLV[b.lvl-1]}</span>`:''}<span class="btn sm" onclick="bldDlg(${i})">🏙️ Ofis binası</span><span class="btn sm s" onclick="closeM();go('trade',{ci:${i}})">Piyasa</span><span class="btn sm s" onclick="slotDlg(${i})">⚓✈️ Slot & ekipman</span></div>`:`<div class="row"><span style="flex:1">Şube maliyeti <b class="gd">${fc(c.cost)}</b> <span class="mu">(${fl(c.cost,k[2])})</span></span><span class="btn ${S.cash<c.cost||!cityOn(i)?'dis':''}" onclick="closeM();buyHub(${i})">Şube aç</span></div>`}
 <b>Buradaki araçlar (${vs.length})</b>${vs.map(v=>`<div class="li" onclick="vinfo(${v.id})"><div class="f"><b>${CATS[M[v.m].cat].ic} ${vname(v)}</b><span>${v.st}</span></div></div>`).join('')||'<span class="mu">—</span>'}
 <b>Buradan teklifler (${cs.length})</b>${cs.map(x=>`<div class="li"><div class="f"><b>${CATS[x.cat].ic} → ${C(x.d).n}</b><span>${fn(x.tons)} t ${x.cargo} · ${fc(x.pay)}</span></div><span class="btn sm" onclick="conDlg(${x.id})">Aç</span></div>`).join('')||'<span class="mu">—</span>'}`)};
function slotDlg(i){const s=S.slots[i]||{},c=C(i),cr=S.crane[i]||0,cc=500e3*Math.pow(2,cr);
 openM('⚓✈️ '+c.n+' slot & ekipman',`<div class="mu">Slotu olmayan limandan/havalimanından kalkan gemi ve uçaklar her seferde yanaşma/slot ücreti öder. Slot sahibi olunca ücret kalkar ve yükleme %20 hızlanır.</div>
 ${c.port&&c.wp?`<div class="li"><div class="f"><b>⚓ Rıhtım hakkı</b><span>3 M $ + 30 B $/ay</span></div>${s.p?'<span class="tag a">Sahipsin</span>':`<span class="btn sm ${S.cash<3e6?'dis':''}" onclick="buySlot(${i},'p')">Al</span>`}</div>`:''}
 <div class="li"><div class="f"><b>✈️ Havalimanı slotu</b><span>2 M $ + 20 B $/ay</span></div>${s.a?'<span class="tag a">Sahipsin</span>':`<span class="btn sm ${S.cash<2e6?'dis':''}" onclick="buySlot(${i},'a')">Al</span>`}</div>
 <div class="li"><div class="f"><b>🏗️ Vinç & forklift · Sv ${cr}/3</b><span>Bu şehirde yükleme süresi -%15/seviye</span></div>${cr<3?`<span class="btn sm ${S.cash<cc?'dis':''}" onclick="buyCrane(${i})">${fc(cc)}</span>`:'<span class="tag y">MAKS</span>'}</div>`)}
function buySlot(i,k){const c=k==='p'?3e6:2e6;if(S.cash<c)return;capex(c);S.slots[i]=Object.assign(S.slots[i]||{},{[k]:1});sfx('buy');slotDlg(i)}
function buyCrane(i){const cr=S.crane[i]||0,c=500e3*Math.pow(2,cr);if(S.cash<c||cr>=3)return;capex(c);S.crane[i]=cr+1;sfx('buy');slotDlg(i)}

// ====================== OFİS BİNALARI ======================
const ccost=i=>C(i).cost||400e3;
const bldCost=(i,l)=>Math.round(ccost(i)*.4*Math.pow(1.7,l)+50e3);
const modCost=(i,k)=>Math.round(ccost(i)*BMOD.find(x=>x[0]===k)[4]*3+60e3);
const bldSlots=l=>2+l*2;
function bldSvg(b){const l=b.lvl,hgt=18+l*13,wd=l<4?36:l<7?46:56,x=60-wd/2,y=150-hgt,rows=Math.min(Math.floor(hgt/7),24),cols=Math.floor(wd/9),col=S.logo.col;
 let w='';for(let r=0;r<rows;r++)for(let c2=0;c2<cols;c2++)w+=`<rect x="${x+4+c2*9}" y="${y+5+r*(hgt-8)/rows}" width="5" height="${Math.max(2,(hgt-8)/rows-2.5)}" fill="${(r*7+c2*3+l)%5?'#9fd8ff':'#f4e7a1'}" opacity=".85"/>`;
 return `<svg viewBox="0 0 120 160" style="width:150px;height:200px"><rect x="0" y="150" width="120" height="10" fill="#1d4a3f"/><rect x="${x}" y="${y}" width="${wd}" height="${hgt}" fill="#2a4f5c" stroke="#5c8a99"/>${w}
 <rect x="${x+wd/2-6}" y="${150-9}" width="12" height="9" fill="#0b1d24"/>${l>=7?`<path d="M60 ${y-14}V${y}" stroke="#ccc"/><circle cx="60" cy="${y-15}" r="2" fill="#ff4d4d"/>`:''}${b.m.heli?`<ellipse cx="60" cy="${y-1}" rx="${wd/2-2}" ry="3" fill="#333" stroke="#ff0"/><text x="56" y="${y+1}" font-size="5" fill="#ff0">H</text>`:''}
 ${b.m.solar?`<rect x="${x+2}" y="${y-4}" width="${wd/3}" height="3" fill="#1e40af"/>`:''}<rect x="${x+wd/2-10}" y="${y+2}" width="20" height="6" fill="${col}"/><text x="${x+wd/2-8}" y="${y+7}" font-size="5">${S.logo.ic}</text>${b.m.park?'<rect x="5" y="143" width="20" height="7" fill="#555"/><text x="9" y="149" font-size="6" fill="#fff">P</text>':''}${b.m.charge?'<text x="95" y="149" font-size="9">🔌</text>':''}</svg>`}
SCR.office=()=>{const hs=Object.keys(S.hubs).map(Number);return `<div class="card mu" style="margin-bottom:9px">🏙️ Her şubede bir ofis binan var. Küçük bir ofisle başla, ${BLV.length} seviyede gökdelene kadar büyüt ve ${BMOD.length} farklı birimle donat. Her seviye daha fazla birim yeri açar; 6. seviyeden itibaren şehir ek teklif getirir.</div>
 <div class="grid g3">${hs.map(i=>{const b=S.bld[i]||{lvl:1,m:{}},n=Object.keys(b.m).length;return `<div class="vc" onclick="bldDlg(${i})"><div class="hd"><div class="em" style="font-size:24px">🏢</div><div class="t"><b>${flg(i)} ${C(i).n}</b><span>${BLV[b.lvl-1]} · Sv ${b.lvl}/10</span></div></div><div class="row"><div class="bar g" style="flex:1"><i style="width:${n/BMOD.length*100}%"></i></div><span class="mu">${n}/${bldSlots(b.lvl)} birim</span></div><span style="font-size:15px">${Object.keys(b.m).map(k=>BMOD.find(x=>x[0]===k)[2]).join('')}</span></div>`}).join('')}</div>`};
function bldDlg(i){const b=S.bld[i]=S.bld[i]||{lvl:1,m:{},inv:0},cur=curOf(i),n=Object.keys(b.m).length,uc=b.lvl<10?bldCost(i,b.lvl):0;
 openM('🏙️ '+C(i).n+' — '+BLV[b.lvl-1],`<div class="row" style="align-items:flex-end">${isoScene(i)}<div style="flex:1"><div class="st"><div>Seviye<b>${b.lvl}/10</b></div><div>Birimler<b>${n}/${bldSlots(b.lvl)}</b></div><div>Aylık gider<b>${fc(ccost(i)*.0015*b.lvl*(b.m.solar?.7:1)*(S.digital?.7:1))}</b></div></div>
 ${b.lvl<10?`<div class="mu">Sonraki: ${BLV[b.lvl]}</div><span class="btn ${S.cash<uc?'dis':''}" onclick="upBld(${i})">⬆️ Binayı büyüt ${fc(uc)} <span class="mu">(${fl(uc,cur)})</span></span>`:'<span class="tag y">Merkez kule — MAKS</span>'}</div></div>
 <b>Birimler (${BMOD.length})</b><div class="grid g2">${BMOD.map(md=>{const has=b.m[md[0]],lock=b.lvl<md[3],full=n>=bldSlots(b.lvl),c=modCost(i,md[0]);
 return `<div class="li" style="${has?'border-color:#1f6d52':''}"><div class="f"><b>${md[2]} ${md[1]}</b><span>${md[5]}${lock?' · 🔒 Sv '+md[3]:''}</span></div>${has?'<span class="tag a">✓</span>':`<span class="btn sm ${lock||full||S.cash<c?'dis':''}" onclick="addMod(${i},'${md[0]}')">${fc(c)}</span>`}</div>`}).join('')}</div>`)}
function upBld(i){const b=S.bld[i],c=bldCost(i,b.lvl);if(b.lvl>=10||S.cash<c)return;capex(c);b.lvl++;b.inv=(b.inv||0)+c;log('🏙️ '+C(i).n+' ofisi büyüdü: '+BLV[b.lvl-1],'a');if(b.lvl===10)addTL('🏙️ '+C(i).n+' merkez kulesi tamamlandı');sfx('buy');checkAch();bldDlg(i)}
function addMod(i,k){const b=S.bld[i],md=BMOD.find(x=>x[0]===k),c=modCost(i,k);if(b.m[k]||b.lvl<md[3]||Object.keys(b.m).length>=bldSlots(b.lvl)||S.cash<c)return;capex(c);b.m[k]=1;b.inv=(b.inv||0)+c;
 if(k==='heli')S.rep=cl(S.rep+3,0,100);if(k==='pent')S.rep=cl(S.rep+5,0,100);log(md[2]+' '+C(i).n+' ofisine '+md[1]+' eklendi.','a');sfx('buy');bldDlg(i)}

// ====================== DÜNYA / ÜLKELER / DÖVİZ ======================
SCR.world=()=>{const r=sub.r||'all',my={};Object.keys(S.hubs).forEach(h=>{const cc=C(+h).cc;my[cc]=(my[cc]||0)+1});
 const cs=Object.keys(CTRY).filter(k=>k!=='MR'||S.mega.space).filter(k=>r==='all'||(r==='my'?my[k]:CITIES.some(c=>c.cc===k&&c.reg===r)));
 return `<div class="card mu" style="margin-bottom:9px">🌍 Her ülkenin kendi para birimi, vergisi ve kuru var. Gelirler varış ülkesinin parasıyla tahsil edilir; teslimata kadar kur değişirse kazancın da değişir. Kiralar yerel parayla sabitlenir.</div>
 <div class="tabs">${[['all','Tümü'],['my','Benim ülkelerim']].concat(Object.keys(REG).map(k=>[k,REG[k][0]])).map(t=>`<b class="${r===t[0]?'on':''}" onclick="go('world',{r:'${t[0]}'})">${t[1]}</b>`).join('')}</div>
 <table class="t"><tr><th>ÜLKE</th><th>KUR (1 $)</th><th>DEĞİŞİM</th><th>VERGİ</th><th>ŞUBE</th><th></th></tr>${cs.map(k=>{const c=CTRY[k],rt=rate(c[2]),ch=rt/CUR[c[2]].b-1,n=CITIES.filter(x=>x.cc===k).length,emb=(S.emb||[]).some(e=>e.u>S.day&&(e.a===k||e.b===k));
 return `<tr onclick="ctryDlg('${k}')"><td>${c[1]} <b>${c[0]}</b>${c[8]?` <span class="mu" style="font-size:10px">${c[8]}</span>`:''}${emb?' 🚫':''}${S.sub[k]?' 🏛️':''}</td><td>${rt.toFixed(rt<10?3:1)} ${c[2]}</td><td class="${ch>0?'dn':'up'}">${ch>0?'▲':'▼'}${pct(Math.abs(ch))}</td><td>%${((c[7]+(S.taxAdj[k]||0))*100).toFixed(1)}</td><td>${my[k]||0}/${n}</td><td>›</td></tr>`}).join('')}</table>
 <div class="mu" style="margin-top:5px">Kur ▲ = yerel para değer kaybetti (o ülkedeki gelirin dolar karşılığı düşer, yerel giderlerin de ucuzlar).</div>`};
function ctryDlg(k){const c=CTRY[k],code=c[2],cs=CITIES.filter(x=>x.cc===k),bal=S.fxw[code]||0,sc=Math.round(1e6*(1+c[7]));
 openM(c[1]+' '+c[0],`<div class="st"><div>Para birimi<b>${code} (${c[3]})</b></div><div>1 $ =<b>${rate(code).toFixed(3)} ${code}</b></div><div>Vergi<b>%${((c[7]+(S.taxAdj[k]||0))*100).toFixed(1)}</b></div><div>Gümrük birliği<b>${c[8]?UNIONN[c[8]]:'—'}</b></div><div>Döviz hesabın<b>${fmtN(bal)} ${code}</b></div><div>Dolar değeri<b>${fc(bal/rate(code))}</b></div></div>
 ${code!=='USD'?`<div class="row" style="flex-wrap:wrap"><span class="btn sm g" onclick="fxBuy('${code}',100e3,'${k}')">${code} al (100 B $)</span><span class="btn sm g" onclick="fxBuy('${code}',1e6,'${k}')">${code} al (1 M $)</span>${bal?`<span class="btn sm s" onclick="fxSell('${code}','${k}')">Tümünü dolara çevir</span>`:''}</div><div class="mu" style="font-size:11px">Döviz alış-satış makası %0,5.</div>`:''}
 <div class="li"><div class="f"><b>🏛️ Yerel şirket (alt şirket)</b><span>Bu ülkede vergi -%15. Kuruluş ${fc(sc)}</span></div>${S.sub[k]?'<span class="tag a">Kuruldu</span>':`<span class="btn sm ${S.cash<sc||!cs.some(x=>S.hubs[x.i])?'dis':''}" onclick="mkSub('${k}',${sc})">Kur</span>`}</div>
 <b>Şehirler (${cs.length})</b>${cs.map(x=>`<div class="li" onclick="cityDlg(${x.i})"><div class="f"><b>${S.hubs[x.i]?'🏢':'🏙️'} ${x.n}</b><span>👥 ${popOf(x.i).toFixed(1)} M · ${(INDC[x.ind]||{}).ic||''} ${x.ind} · ${x.port?'⚓':''}${x.rail?'🛤️':''}✈️ · ${S.hubs[x.i]?BLV[(S.bld[x.i]||{lvl:1}).lvl-1]:fc(x.cost)}</span></div><span>›</span></div>`).join('')}`)}
function fxBuy(code,usd,k){if(S.cash<usd)return toast('Yetersiz bakiye');S.cash-=usd;S.fxw[code]=(S.fxw[code]||0)+usd*rate(code)*.995;ctryDlg(k)}
function fxSell(code,k){const a=S.fxw[code]||0;S.cash+=a/rate(code)*.995;S.fxw[code]=0;sfx('cash');ctryDlg(k)}
function mkSub(k,c){if(S.cash<c)return;capex(c);S.sub[k]=1;log('🏛️ '+CTRY[k][1]+' '+CTRY[k][0]+' alt şirketi kuruldu.','a');ctryDlg(k)}

// ====================== DAHA FAZLA ======================
const MORE=[['mars','🔴','Mars kolonisi','Koloni, üs modülleri, toz fırtınaları'],['fin','💹','Finans','Tahvil, vadeli işlem, kripto, alacaklar, karbon'],['ceo','👔','CEO & Yönetim','Yetenekler, kültür, danışman, güvenlik'],['mega','🏗️','Mega projeler','Otoyol, hiperloop, uzay limanı, zincirler'],
 ['fact','🏭','Fabrikalar','Hammaddeyi ürüne dönüştür'],['design','🛠️','Araç tasarımı','Kendi modelini üret'],['props','🏬','Gayrimenkul','Bina al, kira geliri kazan'],['tele','📡','Telemetri & Asistan','Filo verisi ve öneriler'],
 ['notif','🔔','Bildirim merkezi','Tüm olaylar, filtreli'],['recs','🏅','Rekorlar & Kronoloji','Şirket tarihin'],['editor','🗺️','Harita & senaryo editörü','Şehir ve senaryo ekle'],['prefs','🎨','Logo, ses, erişilebilirlik','Kişiselleştir, yedekle, paylaş']];
SCR.more=()=>`<div class="grid g3">${MORE.map(x=>`<div class="tile" onclick="go('${x[0]}')"><div class="ic" style="background:#1d3a44">${x[1]}</div><div><b>${x[2]}</b><span>${x[3]}</span></div></div>`).join('')}</div>`;

// ---------- FİNANS ----------
SCR.fin=()=>{const rt=rating(),cp=(.05+S.infl)*RATEF[rt],arT=S.ar.reduce((s,r)=>s+r.amtL/rate(r.cur),0),fxT=Object.keys(S.fxw).reduce((s,k)=>s+S.fxw[k]/rate(k),0);
 return `<div class="grid g4"><div class="card"><div class="lbl">Kredi notu</div><b style="font-size:22px" class="${'AAA AA A'.includes(rt)?'up':'dn'}">${rt}</b></div><div class="card"><div class="lbl">Enflasyon</div><b style="font-size:18px">%${(S.infl*100).toFixed(1)}</b><br><span class="mu">Fiyat endeksi ${cpi().toFixed(2)}</span></div>
 <div class="card"><div class="lbl">Alacaklar</div><b style="font-size:18px">${fc(arT)}</b></div><div class="card"><div class="lbl">Döviz hesapları</div><b style="font-size:18px">${fc(fxT)}</b></div></div>
 <h2>📜 Tahvil ihracı <small>· faiz %${(cp*100).toFixed(1)}/yıl · 1 yıl vade</small></h2><div class="row" style="flex-wrap:wrap">${[10e6,50e6,250e6].map(a=>`<span class="btn s ${a>credit()?'dis':''}" onclick="issueBond(${a})">+${fc(a)}</span>`).join('')}</div>
 ${S.bonds.map(b=>`<div class="li"><div class="f"><b>${fc(b.amt)}</b><span>Kupon %${(b.cp*100).toFixed(1)} · vade ${b.due-S.day} gün</span></div></div>`).join('')}
 <h2>📈 Vadeli işlemler <small>· 30 gün, 5x kaldıraç</small></h2><div class="grid g2">${[['fuel','⛽ Yakıt',S.fuel],['frt','🚢 Navlun endeksi',freightIdx()]].map(([k,n,v])=>`<div class="vc"><b>${n}: ${(v*100).toFixed(0)}</b><div class="row"><span class="btn sm g" onclick="openFut('${k}',1)">▲ Yükseliş 1 M $</span><span class="btn sm r" onclick="openFut('${k}',-1)">▼ Düşüş 1 M $</span></div></div>`).join('')}</div>
 ${S.fut.map(f=>{const idx=f.k==='fuel'?S.fuel:freightIdx(),pl=f.amt*f.dir*(idx/f.e0-1)*5;return `<div class="li"><div class="f"><b>${f.k==='fuel'?'⛽':'🚢'} ${f.dir>0?'▲':'▼'} ${fc(f.amt)}</b><span>${f.exp-S.day} gün · anlık <b class="${pl>=0?'up':'dn'}">${fc(pl)}</b></span></div></div>`}).join('')}
 <h2>💳 Alacaklar & faktoring</h2>${S.ar.length?S.ar.map(r=>`<div class="li"><div class="f"><b>${r.n}</b><span>${fmtN(r.amtL)} ${r.cur} ≈ ${fc(r.amtL/rate(r.cur))} · ${r.due-S.day} gün</span></div></div>`).join('')+`<span class="btn" onclick="factor()">⚡ Tümünü şimdi tahsil et (faktoring %4 kesinti) +${fc(arT*.96)}</span>`:'<div class="mu">Vadeli alacak yok.</div>'}
 <h2>₿ Kripto paralar</h2><table class="t"><tr><th>COIN</th><th>FİYAT</th><th>30 GÜN</th><th>SENDE</th><th></th></tr>${COINS.map(([k,n])=>{const o=S.coins[k],h=o.h.slice(-30),mn=Math.min(...h,o.p),mx=Math.max(...h,o.p),ch=h.length?o.p/h[0]-1:0,pts=h.map((v,i)=>`${(i/Math.max(1,h.length-1)*80).toFixed(1)},${(20-(v-mn)/((mx-mn)||1)*18).toFixed(1)}`).join(' ');
 return `<tr><td><b>${k}</b> <span class="mu">${n}</span></td><td>${o.p<1?o.p.toFixed(4):fn(o.p)} $</td><td><svg width="80" height="22"><polyline points="${pts}" fill="none" stroke="${ch>=0?'#35d39a':'#ff6b5b'}" stroke-width="1.5"/></svg> <span class="${ch>=0?'up':'dn'}">${pct(ch)}</span></td><td>${o.own<1?o.own.toFixed(4):fn(o.own)}<br><span class="mu">${fc(o.own*o.p)}</span></td>
 <td><span class="btn sm g" onclick="crypto('${k}',100e3)">+100 B $</span> ${o.own?`<span class="btn sm s" onclick="crypto('${k}',-1)">Sat</span>`:''} <span class="btn sm ${S.cryOn===k?'':'s'}" onclick="S.cryOn=S.cryOn==='${k}'?0:'${k}';render()">${S.cryOn===k?'✓ Ödeme':'Ödeme al'}</span></td></tr>`}).join('')}</table>
 <div class="mu" style="font-size:11px">"Ödeme al" seçili coin ile sözleşme ödemelerinin %10'unu tahsil edersin. Kripto çok oynaktır.</div>
 <h2>🌱 Karbon</h2><div class="card">Karbon fiyatı <b>${fc(S.co2p)}/t</b> · Kredin <b>${fn(S.ccred)} t</b> (${fc(S.ccred*S.co2p)}). Dizel/yakıt kullanan seferler karbon vergisi öder; elektrikli araçlar ve güneş panelleri kredi kazandırır.<div class="row" style="margin-top:5px"><span class="btn sm g" onclick="co2(1000)">+1000 t al</span>${S.ccred>=1?`<span class="btn sm s" onclick="co2(-S.ccred)">Tümünü sat</span>`:''}</div></div>
 <h2>🏝️ Offshore holding & 🤲 Vakıf</h2><div class="grid g2"><div class="vc"><b>Offshore holding</b><span class="mu">Vergiler -%30, ama her yıl %15 denetim riski (ceza: net değerin %10'u).</span>${S.offshore?`<span class="btn sm s" onclick="S.offshore=0;render()">Kapat</span>`:`<span class="btn sm ${S.cash<5e6?'dis':''}" onclick="if(S.cash>=5e6){capex(5e6);S.offshore=1;render()}">Kur (5 M $)</span>`}</div>
 <div class="vc"><b>Hayır vakfı</b><span class="mu">Net değerin %1'ini bağışla: itibar +4 (30 günde bir).</span><span class="btn sm g ${S.charD>S.day-30?'dis':''}" onclick="donate()">Bağış yap (${fc(Math.max(50e3,netWorth()*.01))})</span></div></div>`};
function issueBond(a){if(a>credit())return;const cp=(.05+S.infl)*RATEF[rating()];S.cash+=a;S.bonds.push({amt:a,cp,due:S.day+360});log('📜 '+fc(a)+' tahvil ihraç edildi (%'+(cp*100).toFixed(1)+').');render()}
function openFut(k,dir){const amt=1e6;if(S.cash<amt)return toast('Yetersiz bakiye');S.cash-=amt;S.fut.push({k,dir,amt,e0:k==='fuel'?S.fuel:freightIdx(),exp:S.day+30});toast('📈 Pozisyon açıldı');render()}
function factor(){const t=S.ar.reduce((s,r)=>s+r.amtL/rate(r.cur),0)*.96;earn(t);S.ar=[];toast('⚡ Faktoring: +'+fc(t));render()}
function crypto(k,x){const o=S.coins[k];if(x<0){S.cash+=o.own*o.p*.99;o.own=0;sfx('cash')}else{if(S.cash<x)return toast('Yetersiz bakiye');S.cash-=x;o.own+=x*.99/o.p}render()}
function co2(t){if(t>0){const c=t*S.co2p;if(S.cash<c)return;S.cash-=c;S.ccred+=t}else{S.cash+=-t*S.co2p;S.ccred=0}render()}
function donate(){const a=Math.max(50e3,netWorth()*.01);if(S.cash<a||S.charD>S.day-30)return;spend(a);S.charD=S.day;S.rep=cl(S.rep+4,0,100);log('🤲 Vakfa '+fc(a)+' bağışlandı. İtibar arttı.','a');render()}

// ---------- CEO & YÖNETİM ----------
SCR.ceo=()=>{const c=S.ceo,cc=Math.max(300e3,netWorth()*.02),sc=500e3*Math.pow(S.safety+1,2);
 return `<div class="card"><div class="row"><div style="font-size:40px">👔</div><div style="flex:1"><b style="font-size:17px">${c.n}</b><div class="mu">CEO · Seviye ${c.lvl} · ${c.pts} yetenek puanı</div><div class="bar g"><i style="width:${c.xp/(c.lvl*50)*100}%"></i></div></div></div></div>
 <h2>Yetenekler</h2><div class="grid g3">${Object.keys(CEOSK).map(k=>`<div class="vc"><b>${CEOSK[k][1]} ${CEOSK[k][0]} ${'●'.repeat(c.sk[k])}${'○'.repeat(5-c.sk[k])}</b><span class="mu">${CEOSK[k][2]}</span>${c.sk[k]<5?`<span class="btn sm ${c.pts?'':'dis'}" onclick="skill('${k}')">+1 puan</span>`:''}</div>`).join('')}</div>
 <h2>Şirket kültürü</h2><div class="row" style="flex-wrap:wrap">${Object.keys(CULT).map(k=>`<span class="btn ${S.culture===k?'':'s'}" onclick="S.culture='${k}';render()">${CULT[k][1]} ${CULT[k][0]}</span>`).join('')}</div><div class="mu">${CULT[S.culture][2]}</div>
 <h2>Yönetim araçları</h2><div class="grid g2">
 <div class="vc"><b>🧑‍💼 Danışman kirala</b><span class="mu">30 gün tüm ödemeler +%10.</span>${S.cons>S.day?`<span class="tag a">Aktif · ${S.cons-S.day} gün</span>`:`<span class="btn sm ${S.cash<cc?'dis':''}" onclick="if(S.cash>=${cc}){spend(${cc});S.cons=S.day+30;render()}">${fc(cc)}</span>`}</div>
 <div class="vc"><b>💻 Dijital dönüşüm</b><span class="mu">Ofis giderleri kalıcı -%30, uzaktan çalışma.</span>${S.digital?'<span class="tag a">Tamamlandı</span>':`<span class="btn sm ${S.cash<2e6?'dis':''}" onclick="if(S.cash>=2e6){capex(2e6);S.digital=1;render()}">2 M $</span>`}</div>
 <div class="vc"><b>🦺 İş sağlığı ve güvenliği · Sv ${S.safety}/3</b><span class="mu">Kaza -%15, yaralanma -%20 / seviye.</span>${S.safety<3?`<span class="btn sm ${S.cash<sc?'dis':''}" onclick="if(S.cash>=${sc}){capex(${sc});S.safety++;render()}">${fc(sc)}</span>`:''}</div>
 <div class="vc"><b>🔩 Yedek parça stoku: ${S.parts}</b><span class="mu">Her bakımda 1 parça: bakım -%30, arıza gecikmesi yarıya iner.</span><span class="btn sm" onclick="if(S.cash>=100e3){S.cash-=100e3;S.parts+=50;render()}">+50 parça (100 B $)</span></div>
 <div class="vc"><b>📦 Paketleme kalitesi</b><span class="mu">Hasar oranını belirler (ton başına maliyet).</span><div class="row">${['Ekonomik','Standart','Premium'].map((n,i)=>`<span class="btn sm ${S.pack===i?'':'s'}" onclick="S.pack=${i};render()">${n} ${[0,2,6][i]}$/t</span>`).join('')}</div></div>
 ${S.mega.academy?`<div class="vc"><b>🎓 Şoför akademisi</b><span class="mu">Personel ekranında ekip eğitebilirsin.</span></div>`:''}</div>`};
function skill(k){if(!S.ceo.pts||S.ceo.sk[k]>=5)return;S.ceo.pts--;S.ceo.sk[k]++;render()}

// ---------- MEGA PROJELER ----------
SCR.mega=()=>`<div class="card mu" style="margin-bottom:9px">🏗️ Mega projeler büyük yatırımlar ister ama kalıcı gelir ve avantaj sağlar.</div><div class="grid g2">${MEGA.map(p=>{const k=p[0],has=S.mega[k],lock=level()<p[5]||(p[6]&&!hasT(p[6])),n=has?has.n||1:0,multi=k==='fuel';
 return `<div class="vc ${lock?'lock':''}" ${has?'style="border-color:#1f6d52"':''}><div class="hd"><div class="em" style="font-size:24px">${p[2]}</div><div class="t"><b>${p[1]}</b><span>${p[4]}</span></div></div>
 <div class="row"><span class="mu" style="flex:1">Sv ${p[5]}${p[6]?' · Ar-Ge: '+TECH.find(t=>t.id===p[6]).n:''}${has&&has.a!==undefined?' · '+C(has.a).n+' ⇄ '+C(has.b).n:''}${has&&has.c!==undefined?' · '+C(has.c).n:''}${multi&&n?' · '+n+' istasyon':''}</span>
 ${has&&!multi?'<span class="tag a">✓ Aktif</span>':`<span class="btn sm ${lock||S.cash<p[3]||(multi&&n>=10)?'dis':''}" onclick="megaDlg('${k}')">${fc(p[3])}</span>`}</div></div>`}).join('')}</div>`;
function megaDlg(k){const p=MEGA.find(x=>x[0]===k),hs=Object.keys(S.hubs).map(Number);if(S.cash<p[3])return;
 if(k==='road'||k==='hyper'){const pr=[];hs.forEach(a=>hs.forEach(b=>{if(a<b&&C(a).land===C(b).land&&hav(a,b)<(k==='road'?900:2500))pr.push([a,b])}));
  openM(p[2]+' '+p[1],pr.length?pr.map(([a,b])=>`<div class="li"><div class="f"><b>${C(a).n} ⇄ ${C(b).n}</b><span>${fn(hav(a,b))} km</span></div><span class="btn sm" onclick="buildMega('${k}',{a:${a},b:${b}})">İnşa et</span></div>`).join(''):'<div class="empty">Uygun şube çifti yok (aynı kıtada, yakın iki şube gerekli).</div>');return}
 if(k==='space'){openM(p[2]+' '+p[1],hs.map(h=>`<div class="li"><div class="f"><b>${C(h).n}</b></div><span class="btn sm" onclick="buildMega('space',{c:${h}})">Burada kur</span></div>`).join(''));return}
 buildMega(k,{})}
function buildMega(k,o){const p=MEGA.find(x=>x[0]===k);if(S.cash<p[3])return;capex(p[3]);if(k==='fuel'){S.mega.fuel=S.mega.fuel||{n:0,inv:0};S.mega.fuel.n++;S.mega.fuel.inv+=p[3]}else S.mega[k]=Object.assign({inv:p[3]},o);
 if(k==='museum')S.rep=cl(S.rep+5,0,100);log('🏗️ Mega proje tamamlandı: '+p[1],'a');addTL('🏗️ '+p[1]+' tamamlandı');sfx('ach');checkAch();closeM();render()}

// ---------- FABRİKALAR ----------
FACT.length=0;FACT.push(['Oto parçası fabrikası','⚙️',[[2,200],[3,20]],[8,58]],['Elektronik montaj','💻',[[3,30],[1,50]],[7,18]],['Zeytinyağı işleme','🫒',[[0,300]],[9,18]],['Çelik haddehanesi','🔩',[[5,300],[6,500]],[2,500]]);
SCR.fact=()=>{const ws=Object.keys(S.wh).map(Number).filter(i=>S.hubs[i]);return `<div class="card mu" style="margin-bottom:9px">🏭 Fabrikalar şehirdeki deponun hammaddesini her gün işleyip ürüne dönüştürür. Hammaddeyi piyasadan al veya başka depolardan sevk et.</div>
 ${ws.length?ws.map(i=>{const f=S.fact[i];return `<div class="card" style="margin-bottom:8px"><b>${flg(i)} ${C(i).n}</b> · depo ${fn(whUsed(i))}/${fn(whCap(i))} t<br>${f?`${FACT[f.k][1]} <b>${FACT[f.k][0]}</b> · Sv ${f.lvl}/5 · üretim günleri ${f.days||0}, bekleme ${f.idle||0}<br><span class="mu">Günde: ${FACT[f.k][2].map(([k,q])=>fn(q*f.lvl)+' t '+COMS[k][0]).join(' + ')} → ${fn(FACT[f.k][3][1]*f.lvl)} t ${COMS[FACT[f.k][3][0]][0]}</span><br>${f.lvl<5?`<span class="btn sm ${S.cash<3e6*f.lvl*f.lvl?'dis':''}" onclick="upFact(${i})">⬆️ ${fc(3e6*f.lvl*f.lvl)}</span>`:''}`
 :FACT.map((r,k)=>`<div class="li"><div class="f"><b>${r[1]} ${r[0]}</b><span>${r[2].map(([c,q])=>q+' t '+COMS[c][0]).join(' + ')} → ${r[3][1]} t ${COMS[r[3][0]][0]} /gün</span></div><span class="btn sm ${S.cash<3e6?'dis':''}" onclick="mkFact(${i},${k})">3 M $</span></div>`).join('')}</div>`}).join(''):'<div class="empty">Önce Depo ekranından bir depo kur.</div>'}`};
function mkFact(i,k){if(S.cash<3e6)return;capex(3e6);S.fact[i]={k,lvl:1,inv:3e6};log('🏭 '+C(i).n+' '+FACT[k][0]+' kuruldu.','a');render()}
function upFact(i){const f=S.fact[i],c=3e6*f.lvl*f.lvl;if(S.cash<c||f.lvl>=5)return;capex(c);f.lvl++;f.inv+=c;render()}

// ---------- ARAÇ TASARIMI ----------
let DZ={cat:'truck',tier:2,b:1,e:1,r:1,name:'',col:'#f4bf45'};
SCR.design=()=>{if(!hasT('proto'))return `<div class="empty">Araç tasarlamak için Ar-Ge'de "Prototip araç geliştirme" araştırılmalı.<br><br><span class="btn" onclick="go('tech')">Ar-Ge</span></div>`;
 const pm=customModel(Object.assign({},DZ,{name:DZ.name||'Prototip'})),fac=S.mega.factory;
 return `<div class="card"><b>🛠️ Yeni model tasarla</b><div class="mu">Kategori, sınıf ve özellik paketlerini seç. Araç fabrikası mega projesi varsa modellerin piyasaya satılır ve filon %30 ucuza alır.</div>
 <div class="tabs" style="margin-top:6px">${['truck','train','ship','plane','bus','ferry','pax','barge'].map(k=>`<b class="${DZ.cat===k?'on':''}" onclick="DZ.cat='${k}';render()">${CATS[k].ic} ${CATS[k].n}</b>`).join('')}</div>
 ${[['tier','Sınıf',6,'Sınıf '],['b','Gövde (kapasite +%8)',4,''],['e','Motor (hız +%6)',4,''],['r','Güvenilirlik paketi',4,'']].map(([k,n,mx,p])=>`<div class="row" style="margin:3px 0"><span style="width:160px">${n}</span>${Array.from({length:mx},(_,i)=>`<span class="btn sm ${DZ[k]===i?'':'s'}" onclick="DZ.${k}=${i};render()">${p}${i+(k==='tier'?1:0)}</span>`).join('')}</div>`).join('')}
 <div class="row"><input placeholder="Model adı" value="${esc(DZ.name)}" onchange="DZ.name=this.value"><input type="color" value="${DZ.col}" style="width:60px" onchange="DZ.col=this.value"></div>
 <div class="row" style="margin-top:6px">${em(pm)}<div class="st" style="flex:1"><div>Kapasite<b>${fn(pm.cap)} ${unit(pm)}</b></div><div>Hız<b>${pm.spd} km/s</b></div><div>Yakıt<b>${pm.fuel} L/km</b></div><div>Fiyat<b>${fc(pm.price*(fac?.7:1))}</b></div><div>Güvenilirlik<b>%${Math.round(pm.rel*100)}</b></div><div>Ar-Ge maliyeti<b>${fc(pm.price*2)}</b></div></div></div>
 <span class="btn g ${S.cash<pm.price*2?'dis':''}" onclick="mkDesign()">🧪 Prototipi üret (${fc(pm.price*2)})</span></div>
 <h2>Modellerin <small>· ${S.custom.length}</small></h2><div class="grid g3">${M.slice(BASE_M).map(m=>`<div class="vc"><div class="hd">${em(m)}<div class="t"><b>${m.name}</b><span>${m.brand} · ${CATS[m.cat].n}</span></div></div><div class="row"><b class="gd" style="flex:1">${fc(m.price*(fac?.7:1))}</b><span class="btn sm" onclick="buyCDlg(${m.id})">Satın al</span></div></div>`).join('')||'<div class="mu">Henüz model yok.</div>'}</div>`};
function mkDesign(){const cm=Object.assign({},DZ,{name:DZ.name||('Prototip '+(S.custom.length+1))}),pm=customModel(cm);if(S.cash<pm.price*2)return;capex(pm.price*2);S.custom.push(cm);M.push(customModel(cm));log('🧪 Yeni model tasarlandı: '+cm.name,'a');addTL('🧪 Kendi modelin: '+cm.name);sfx('ach');DZ.name='';render()}
function buyCDlg(mid){const m=M[mid],ok=Object.keys(S.hubs).map(Number).filter(h=>hubOk(m.cat,h)),pr=m.price*(S.mega.factory?.7:1);
 openM('🛒 '+m.name,ok.map(h=>`<div class="li"><div class="f"><b>🏢 ${C(h).n}</b></div><span class="btn sm ${S.cash<pr?'dis':''}" onclick="if(S.cash>=${pr}){capex(${pr});newV(${mid},${h},{st:'deliv',until:S.t+3});closeM();render()}">${fc(pr)}</span></div>`).join('')||'<div class="empty">Uygun şube yok.</div>')}

// ---------- GAYRİMENKUL ----------
const PROPT=[['Depo binası','🏬',.8,.075],['Ofis katı','🏢',1.2,.065],['AVM dükkânı','🛍️',2,.085],['Otel','🏨',3,.07]];
SCR.props=()=>{const hs=Object.keys(S.hubs).map(Number);return `<div class="card mu" style="margin-bottom:9px">🏬 Şube olan şehirlerde gayrimenkul al; aylık kira geliri ve değer artışı kazan.</div>
 <h2>Portföy <small>· ${S.props.length}</small></h2>${S.props.map((p,i)=>`<div class="li"><div class="f"><b>${PROPT[p.k][1]} ${PROPT[p.k][0]} · ${C(p.c).n}</b><span>Değer ${fc(p.val)} · kira ${fc(p.val*p.y/12)}/ay</span></div><span class="btn sm s" onclick="sellProp(${i})">Sat</span></div>`).join('')||'<div class="mu">Gayrimenkul yok.</div>'}
 <h2>Satılık</h2><div class="grid g2">${hs.slice(0,30).map(h=>PROPT.map((t,k)=>{const pr=Math.round(C(h).cost*t[2]*(S.popm[h]||1)*cpi());return `<div class="li"><div class="f"><b>${t[1]} ${t[0]} · ${C(h).n}</b><span>Getiri %${(t[3]*100).toFixed(1)}/yıl</span></div><span class="btn sm ${S.cash<pr?'dis':''}" onclick="buyProp(${h},${k},${pr})">${fc(pr)}</span></div>`}).join('')).join('')}</div>`};
function buyProp(c,k,pr){if(S.cash<pr)return;capex(pr);S.props.push({c,k,val:pr,y:PROPT[k][3]});sfx('buy');render()}
function sellProp(i){const p=S.props[i];S.cash+=p.val*.97;S.props.splice(i,1);sfx('cash');render()}

// ---------- TELEMETRİ & ASİSTAN ----------
let TELEC={k:''};
SCR.tele=()=>{const key=S.day+'_'+S.veh.length+'_'+openCons().length;if(TELEC.k!==key){TELEC.k=key;TELEC.s=null}let sug=TELEC.s;if(!sug){sug=[];S.veh.filter(v=>v.st==='idle'&&!CATS[M[v.m].cat].pax&&!CATS[M[v.m].cat].city).forEach(v=>{let best=null,bs=0;openCons().forEach(c=>{if(!vOk(v,c.cat,c.tons,c.eq,c.o,c.d))return;let t=legDays(v,c.o,c.d);if(v.city!==c.o)t+=legDays(v,v.city,c.o);if(S.t+t>c.dl+.5)return;const sc=c.pay/t;if(sc>bs){bs=sc;best=c}});if(best)sug.push([v,best,bs])});
 sug.sort((a,b)=>b[2]-a[2]);TELEC.s=sug}
 return `<h2>🤖 Asistan önerileri</h2>${sug.slice(0,8).map(([v,c,sc])=>`<div class="li"><div class="f"><b>${vname(v)} → ${C(c.o).n} → ${C(c.d).n}</b><span>${c.cargo} · ${fc(c.pay)} · ≈${fc(sc)}/gün</span></div><span class="btn sm g" onclick="assign(${c.id},${v.id})">Gönder</span></div>`).join('')||'<div class="mu">Şu an öneri yok. Boşta araç ya da uygun teklif bulunmuyor.</div>'}
 <h2>📡 Filo telemetrisi</h2><table class="t"><tr><th>ARAÇ</th><th>DURUM</th><th>HIZ</th><th>KULLANIM</th><th>YAKIT $/km</th><th>EKİP</th></tr>${S.veh.slice(0,80).map(v=>{const m=M[v.m],age=Math.max(1,S.day-v.bought),use=cl(v.km/age/(VS(v).spd*CATS[m.cat].hrs)*100,0,100),cr=crewOf(v);
 return `<tr onclick="vinfo(${v.id})"><td>${CATS[m.cat].ic} ${vname(v)}</td><td>${v.st}</td><td>${v.st==='move'?Math.round(VS(v).spd)+' km/s':'0'}</td><td>%${Math.round(use)}</td><td>${(fuelCost(v,1,v.city)).toFixed(2)}</td><td>${cr?'😴'+Math.round(cr.fat):'—'}</td></tr>`}).join('')}</table>`};

// ---------- BİLDİRİM MERKEZİ ----------
SCR.notif=()=>{const f=sub.f||'all',q=(sub.q||'').toLowerCase(),L=S.log.filter(l=>(f==='all'||l.c===(f==='o'?'':f))&&(!q||l.t.toLowerCase().includes(q)));
 return `<div class="tabs">${[['all','Tümü'],['a','✅ Başarılı'],['r','⚠️ Uyarılar'],['y','📰 Olaylar'],['o','💬 Diğer']].map(t=>`<b class="${f===t[0]?'on':''}" onclick="go('notif',{f:'${t[0]}',q:'${esc(sub.q||'')}'})">${t[1]}</b>`).join('')}</div>
 <input placeholder="🔍 Ara ve Enter'a bas" value="${esc(sub.q||'')}" onchange="go('notif',{f:'${f}',q:this.value})"><div class="log" style="margin-top:8px">${L.map(l=>`<div class="${l.c}"><span class="mu">Gün ${l.d}</span> · ${l.t}</div>`).join('')||'<div>—</div>'}</div>`};

// ---------- REKORLAR & KRONOLOJİ ----------
SCR.recs=()=>{const r=S.recd,row=(n,k,f)=>`<div class="card"><div class="lbl">${n}</div><b style="font-size:16px">${r[k]?f(r[k].v):'—'}</b>${r[k]?`<br><span class="mu">Gün ${r[k].d}</span>`:''}</div>`;
 return `<h2>🏅 Rekorlar</h2><div class="grid g4">${row('En büyük filo','fleet',v=>v+' araç')}${row('En yüksek kasa','cash',fc)}${row('En büyük teslimat','bigDel',fc)}${row('İlk milyon','m1',v=>'Gün '+v)}${row('İlk milyar','b1',v=>'Gün '+v)}${row('Hızlı mod rekoru','x',v=>v)}</div>
 <div class="mu">Hızlı mod en iyi skorun: ${fc(OPT.blitz||0)}</div>
 <h2>📜 Şirket kronolojisi</h2><div class="log">${S.tl.map(t=>`<div class="y"><span class="mu">Gün ${t.d}</span> · ${t.t}</div>`).join('')||'<div>—</div>'}</div>`};

// ---------- EDİTÖRLER ----------
let EDITPICK=false;
SCR.editor=()=>`<h2>🗺️ Harita editörü</h2><div class="card">Haritaya kendi şehrini ekle. "Haritadan seç"e bas, sonra haritada bir noktaya dokun.<div class="row" style="margin-top:6px"><span class="btn" onclick="EDITPICK=true;go('map');toast('📍 Haritada bir noktaya dokun')">📍 Haritadan seç</span></div>
 ${S.cityAdd.length?`<div class="mu" style="margin-top:6px">Eklenen şehirler: ${S.cityAdd.map(c=>c.n).join(', ')}</div>`:''}</div>
 <h2>🎯 Senaryo editörü</h2><div class="card"><div class="mu">Oluşturduğun senaryolar yeni oyun ekranında görünür (tüm kayıtlarda).</div>
 <div class="row"><input id="se_n" placeholder="Senaryo adı"></div><div class="row"><span style="width:120px">Başlangıç parası</span><input id="se_c" type="number" value="500000"></div><div class="row"><span style="width:120px">Başlangıç seviyesi</span><input id="se_l" type="number" value="1"></div>
 <div class="row"><span style="width:120px">Hedef</span><select id="se_g"><option value="nw">Net değer ($)</option><option value="fleet">Araç sayısı</option><option value="hubs">Şube sayısı</option><option value="del">Teslimat sayısı</option></select><input id="se_t" type="number" value="100000000"></div>
 <div class="row"><span style="width:120px">Süre (gün)</span><input id="se_d" type="number" value="1080"></div><span class="btn g" onclick="saveScn()">💾 Senaryoyu kaydet</span>
 ${(OPT.cscn||[]).map((c,i)=>`<div class="li"><div class="f"><b>${esc(c.n)}</b><span>${c.g} ≥ ${fn(c.t)} · ${c.d} gün</span></div><span class="btn sm r" onclick="OPT.cscn.splice(${i},1);saveOpt();addCustomScn();render()">Sil</span></div>`).join('')}</div>`;
function saveScn(){const g=id=>document.getElementById(id).value;const c={n:g('se_n')||'Özel senaryo',c:+g('se_c')||5e5,l:+g('se_l')||1,g:g('se_g'),t:+g('se_t')||1e8,d:+g('se_d')||1080};OPT.cscn=(OPT.cscn||[]).concat(c);saveOpt();addCustomScn();toast('💾 Senaryo kaydedildi');render()}
function addCustomScn(){for(let i=SCN.length-1;i>=0;i--)if(SCN[i].id.startsWith('c_'))SCN.splice(i,1);
 (OPT.cscn||[]).forEach((c,i)=>{const gv={nw:()=>netWorth(),fleet:()=>S.veh.length,hubs:()=>Object.keys(S.hubs).length,del:()=>S.tot.del}[c.g];
  SCN.push({id:'c_'+i,n:'✏️ '+c.n,d:'Özel senaryo: '+fc(c.c)+' ile başla, '+c.d+' günde hedefe ulaş.',days:c.d,rw:0,setup:()=>{S.cash=c.c;S.xp=lvlXp(Math.max(1,c.l))},goal:()=>gv()>=c.t,prog:()=>fn(gv())+' / '+fn(c.t)})})}
function addCityDlg(lat,lon){let best=0,bd=1e9;CITIES.forEach(c=>{if(c.land==='MARS')return;const d=havLL(lat,lon,c.lat,c.lon);if(d<bd){bd=d;best=c.i}});const nb=C(best);
 openM('📍 Yeni şehir',`<div class="mu">Konum ${lat.toFixed(2)}, ${lon.toFixed(2)} · en yakın şehir ${nb.n} (${fn(bd)} km) · ülke ${ctry(best)[1]} ${ctry(best)[0]}</div><input id="ac_n" placeholder="Şehir adı">
 <label class="row"><input type="checkbox" id="ac_p" style="width:auto"> Liman</label><label class="row"><input type="checkbox" id="ac_r" style="width:auto" checked> Demiryolu</label>
 <span class="btn g" onclick="addCity(${lat},${lon},${best})">Ekle</span>`)}
function addCity(lat,lon,nbi){const nb=C(nbi),n=document.getElementById('ac_n').value||'Yeni şehir',p=document.getElementById('ac_p').checked;let wp='';
 if(p){let bd=1e9;for(const k in WP){if(k==='casp'&&nb.wp!=='casp')continue;const d=havLL(lat,lon,WP[k][0],WP[k][1]);if(d<bd){bd=d;wp=k}}}
 const c={n,lat,lon,land:nb.land,port:p&&!!wp,rail:document.getElementById('ac_r').checked,cost:Math.max(80e3,nb.cost*.5),reg:nb.reg,wp,cc:nb.cc,pop:.3,ind:'Lojistik'};
 S.cityAdd.push(c);CITIES.push(Object.assign({},c,{i:CITIES.length}));N=CITIES.length;for(const k in SP)delete SP[k];log('📍 Haritaya yeni şehir eklendi: '+n,'a');closeM();render()}
const _initMap=initMap;initMap=function(){_initMap();const cv=document.getElementById('mapc');if(!cv)return;const up=cv.onpointerup;
 cv.onpointerup=e=>{if(EDITPICK&&drag&&!drag.mv){const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,s=cv.clientWidth/360*MV.z;EDITPICK=false;drag=null;addCityDlg(MV.y-(py-cv.clientHeight/2)/s,MV.x+(px-cv.clientWidth/2)/s);return}up(e)}};

// ---------- KİŞİSELLEŞTİRME, SES, ERİŞİLEBİLİRLİK, YEDEK, PAYLAŞ ----------
const LCOL=['#f4bf45','#35d39a','#4aa8ff','#ff6b5b','#b07cff','#f08a3c','#22d3ee','#e5e7eb','#ec4899','#84cc16'],LIC=['🚚','🦅','🌍','⚓','✈️','🚀','🐺','⭐','🔷','🦁'];
SCR.prefs=()=>`<h2>🎨 Logo & renk</h2><div class="card"><div class="row" style="flex-wrap:wrap">${LCOL.map(c=>`<span onclick="S.logo.col='${c}';topCache='';render()" style="width:28px;height:28px;border-radius:8px;background:${c};border:2px solid ${S.logo.col===c?'#fff':'transparent'};display:inline-block"></span>`).join('')}</div>
 <div class="row" style="flex-wrap:wrap;margin-top:6px">${LIC.map(i=>`<span class="btn sm ${S.logo.ic===i?'':'s'}" onclick="S.logo.ic='${i}';topCache='';render()">${i}</span>`).join('')}</div>
 <label class="row" style="margin-top:6px"><input type="checkbox" style="width:auto" ${S.logo.paint?'checked':''} onchange="S.logo.paint=this.checked?1:0;render()"> Tüm araçları şirket rengine boya</label></div>
 <h2>🔊 Ses</h2><div class="card"><div class="row"><span style="width:110px">Efektler</span><input type="range" min="0" max="1" step=".05" value="${OPT.vs==null?.8:OPT.vs}" onchange="OPT.vs=+this.value;saveOpt()"></div><div class="row"><span style="width:110px">Müzik</span><input type="range" min="0" max="1" step=".05" value="${OPT.vm==null?.6:OPT.vm}" onchange="OPT.vm=+this.value;saveOpt()"></div>
 <div class="row" style="flex-wrap:wrap">${TRACKS.map((t,i)=>`<span class="btn sm ${(OPT.trk||0)===i?'':'s'}" onclick="OPT.trk=${i};mStep=0;saveOpt();render()">🎵 ${t[0]}</span>`).join('')}</div>
 <label class="row"><input type="checkbox" style="width:auto" ${OPT.anim?'checked':''} onchange="OPT.anim=this.checked?1:0;saveOpt()"> Sefer başlangıcında araç animasyonu ve motor sesi</label></div>
 <h2>♿ Erişilebilirlik</h2><div class="card"><div class="row">${[[1,'Normal'],[1.12,'Büyük'],[1.25,'Çok büyük']].map(([z,n])=>`<span class="btn sm ${(OPT.fs||1)===z?'':'s'}" onclick="OPT.fs=${z};saveOpt();render()">🔠 ${n}</span>`).join('')}</div>
 <label class="row" style="margin-top:6px"><input type="checkbox" style="width:auto" ${OPT.cb?'checked':''} onchange="OPT.cb=this.checked?1:0;saveOpt();render()"> Renk körü modu (yeşil/kırmızı yerine mavi/turuncu)</label></div>
 <h2>💾 Yedekleme</h2><div class="card"><div class="mu">Kayıt kodunu kopyala, başka telefonda "İçe aktar" ile yükle.</div><textarea id="exp" style="width:100%;height:60px;background:#0b1d24;color:#9fd8ff;border-radius:8px;border:1px solid var(--ln)" readonly></textarea>
 <div class="row"><span class="btn s sm" onclick="document.getElementById('exp').value=expCode()">🔑 Kodu oluştur</span><span class="btn s sm" onclick="copyTxt('exp')">📋 Kopyala</span></div><textarea id="imp" placeholder="Kayıt kodunu buraya yapıştır" style="width:100%;height:50px;background:#0b1d24;color:#e9f2f5;border-radius:8px;border:1px solid var(--ln);margin-top:6px"></textarea><span class="btn" onclick="impCode()">📥 İçe aktar (bu kayda yazar)</span></div>
 <h2>📣 Paylaş</h2><div class="card"><div style="background:linear-gradient(135deg,${S.logo.col},#0f2a33);border-radius:14px;padding:14px"><b style="font-size:18px">${S.logo.ic} ${esc(S.name)}</b><div>Seviye ${level()} · ${S.veh.length} araç · ${Object.keys(S.hubs).length} şube · ${new Set(Object.keys(S.hubs).map(h=>C(+h).cc)).size} ülke</div><div class="big" style="font-size:22px">${fc(netWorth())}</div><div class="mu" style="color:#fff">Lojistik İmparatorluğu</div></div>
 <span class="btn g" onclick="shareCard()" style="margin-top:6px">📤 Paylaş</span></div>`;
function expCode(){try{return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}catch(e){return ''}}
function impCode(){try{const t=document.getElementById('imp').value.trim();const o=JSON.parse(decodeURIComponent(escape(atob(t))));if(!o.veh)throw 0;S=o;mig();save();toast('📥 Kayıt yüklendi');go('home')}catch(e){toast('Geçersiz kayıt kodu')}}
function copyTxt(id){const el=document.getElementById(id);el.select();try{document.execCommand('copy');toast('📋 Kopyalandı')}catch(e){}}
function shareCard(){const t=`${S.logo.ic} ${S.name} — Lojistik İmparatorluğu\nSeviye ${level()} · ${S.veh.length} araç · ${Object.keys(S.hubs).length} şube · net değer ${fc(netWorth())}`;try{if(window.Android&&Android.share){Android.share(t);return}}catch(e){}
 try{navigator.share?navigator.share({text:t}):(navigator.clipboard.writeText(t),toast('📋 Panoya kopyalandı'))}catch(e){toast('Paylaşılamadı')}}

// ---------- ARAMA ----------
function searchDlg(){openM('🔍 Ara','<input id="sq" placeholder="Araç, şehir, ülke veya yük ara…" oninput="searchRun(this.value)"><div id="sres" class="log"></div>');setTimeout(()=>{const e=document.getElementById('sq');if(e)e.focus()},50)}
function searchRun(q){q=q.toLowerCase().trim();const r=[];if(q.length>=2){
 S.veh.forEach(v=>{if((vname(v)+' #'+v.id).toLowerCase().includes(q))r.push(`<div onclick="vinfo(${v.id})">${CATS[M[v.m].cat].ic} ${vname(v)} #${v.id} · ${C(v.city).n}</div>`)});
 CITIES.forEach(c=>{if(c.n.toLowerCase().includes(q)||(ctry(c.i)[0]).toLowerCase().includes(q))r.push(`<div onclick="cityDlg(${c.i})">${flg(c.i)} ${c.n}${S.hubs[c.i]?' 🏢':''}</div>`)});
 openCons().forEach(c=>{if((c.cargo+' '+C(c.o).n+' '+C(c.d).n).toLowerCase().includes(q))r.push(`<div onclick="conDlg(${c.id})">📦 ${c.cargo} · ${C(c.o).n} → ${C(c.d).n} · ${fc(c.pay)}</div>`)})}
 document.getElementById('sres').innerHTML=tx(r.slice(0,40).join('')||'<div class="mu">Sonuç yok</div>')}

// ---------- FİLO: TOPLU İŞLEMLER ----------
const _fleet=SCR.fleet;SCR.fleet=()=>`<div class="row" style="flex-wrap:wrap;margin-bottom:8px"><span class="btn sm s" onclick="bulk('svc')">🔧 Boştakilere bakım</span><span class="btn sm s" onclick="bulk('ai')">🤖 Tümü otomatik</span><span class="btn sm s" onclick="bulk('aioff')">✋ Otomatiği kapat</span><span class="btn sm s" onclick="bulk('ret')">↩️ Dönüş yükü aç</span><span class="btn sm r" onclick="bulk('sell')">💸 Yıpranmışları sat (%30 altı)</span></div>`+_fleet();
function bulk(k){let n=0;S.veh.forEach(v=>{const c=CATS[M[v.m].cat];if(k==='svc'&&v.st==='idle'&&v.cond<95&&S.cash>serviceCost(v)){service(v,true);n++}
 if(k==='ai'&&!c.pax&&!c.city&&!v.line){v.ai='profit';autoDispatch(v);n++}if(k==='aioff'&&v.ai){v.ai=0;n++}if(k==='ret'&&!c.pax&&!c.city){v.ret=1;n++}});
 if(k==='sell'){S.veh.filter(v=>v.st==='idle'&&v.cond<30&&!v.lease).forEach(v=>{S.cash+=vval(v);const c=crewOf(v);if(c)c.v=null;S.veh=S.veh.filter(x=>x!==v);n++})}toast('✅ '+n+' araç');render()}

// ---------- GÖREVLER: MEYDAN OKUMA ----------
const _quest=SCR.quest;SCR.quest=()=>{const c=S.chal,p=chalProg();return (c?`<div class="card" style="margin-bottom:9px;border-color:#7a6020"><div class="row"><b style="flex:1">🏁 Haftalık meydan okuma: ${c.t}</b><span class="gd">🎁 ${fc(c.rw)}</span></div><div class="qp"><div class="bar g"><i style="width:${p*100}%"></i></div><span class="mu">${c.u-S.day} gün</span>${c.cl?'<span class="tag a">Alındı</span>':`<span class="btn sm ${p<1?'dis':'g'}" onclick="claimChal()">Al</span>`}</div></div>`:'')+_quest()};

// ---------- PERSONEL EKLERİ ----------
const _staff=SCR.staff;SCR.staff=()=>{const inj=S.crew.filter(c=>c.inj>S.day);return _staff()+`<h2>Ekip özellikleri</h2><div class="row" style="flex-wrap:wrap">${Object.keys(TRAITS).map(k=>`<span class="chip">${TRAITS[k][1]} ${TRAITS[k][0]}: ${S.crew.filter(c=>c.tr===k).length} · ${TRAITS[k][2]}</span>`).join('')}</div>
 ${inj.length?`<h2>🚑 Yaralı ekip</h2>${inj.map(c=>`<div class="li"><div class="f"><b>${c.n}</b><span>${c.inj-S.day} gün iyileşme</span></div></div>`).join('')}`:''}
 ${S.mega.academy?`<h2>🎓 Akademi eğitimi</h2><div class="grid g3">${S.crew.filter(c=>c.lvl<5).slice(0,12).map(c=>`<div class="li"><div class="f"><b>${c.n} ${'★'.repeat(c.lvl)}</b><span>${c.age} yaş</span></div><span class="btn sm ${S.cash<CFEE[c.lvl+1]*.6?'dis':''}" onclick="train(${c.id})">${fc(CFEE[c.lvl+1]*.6)}</span></div>`).join('')}</div>`:''}`};
function train(id){const c=S.crew.find(x=>x.id===id);if(!c||c.lvl>=5)return;const f=CFEE[c.lvl+1]*.6;if(S.cash<f)return;capex(f);c.lvl++;c.xp=Math.max(c.xp,CXP[c.lvl]);toast('🎓 '+c.n+' '+c.lvl+' yıldız');render()}

// ---------- PİYASA EKLERİ (rakip stratejileri) ----------
const _market=SCR.market;SCR.market=()=>_market()+`<h2>⚔️ Rakip stratejileri</h2><table class="t"><tr><th>RAKİP</th><th>CEO</th><th></th></tr>${S.rv.map((r,i)=>r.acq?'':`<tr><td>${RIV[i][0]}${S.pw[i]>S.day?' ⚔️':''}${S.jv[i]?' 🤝':''}</td><td>${RIVCEO[i][0]}</td><td>
 ${S.pw[i]>S.day?`<span class="tag r">Fiyat savaşı ${S.pw[i]-S.day} gün</span>`:`<span class="btn sm r" onclick="S.pw[${i}]=S.day+30;log('⚔️ ${RIV[i][0]} ile fiyat savaşı başladı!','y');render()">⚔️ Fiyat savaşı</span>`}
 ${S.jv[i]?`<span class="btn sm s" onclick="endJV(${i})">Ortaklığı bitir</span>`:`<span class="btn sm g" onclick="jv(${i})">🤝 Ortak girişim (${fc(r.nw*.02)})</span>`}
 <span class="btn sm s" onclick="spy(${i})">🕵️ Casusluk (${fc(Math.max(1e6,r.nw*.02))})</span></td></tr>`).join('')}</table>
 <div class="mu" style="font-size:11px">Fiyat savaşı: 30 gün ödemelerin -%10, rakibin her gün küçülür. Ortak girişim: aylık %2 kâr payı. Casusluk: başarı %60 (Ar-Ge hızlanır veya rakip zarar görür), yakalanırsan ceza.</div>`;
function jv(i){const a=S.rv[i].nw*.02;if(S.cash<a)return toast('Yetersiz bakiye');capex(a);S.jv[i]=a;log('🤝 '+RIV[i][0]+' ile ortak girişim kuruldu.','a');render()}
function endJV(i){S.cash+=S.jv[i]*.8;delete S.jv[i];render()}
function spy(i){const r=S.rv[i],c=Math.max(1e6,r.nw*.02);if(S.cash<c)return toast('Yetersiz bakiye');spend(c);
 if(R()<.6){if(S.rs&&R()<.5){S.rs.u=Math.max(S.day,S.rs.u-5);log('🕵️ Casusluk başarılı: Ar-Ge 5 gün hızlandı.','a')}else{r.nw*=.95;log('🕵️ Casusluk başarılı: '+RIV[i][0]+' %5 değer kaybetti.','a')}}
 else{const f=5e6*fineMul();spend(f);S.rep=cl(S.rep-10,0,100);log('🚨 Casusluk ortaya çıktı! Ceza '+fc(f)+', itibar -10.','r');sfx('bad')}render()}

// ---------- DEPO EKİ ----------
const _trade=SCR.trade;SCR.trade=()=>_trade()+`<div class="row" style="margin-top:9px"><span class="btn s" onclick="go('fact')">🏭 Fabrikalar</span><span class="btn s" onclick="go('props')">🏬 Gayrimenkul</span></div>`;

// ---------- ANA EKRAN EKİ ----------
const _home=SCR.home;SCR.home=()=>{const h=holiday(),emb=(S.emb||[]).filter(e=>e.u>S.day),dis=Object.keys(S.dis).filter(c=>S.dis[c]>S.day);
 const info=(h?`<span class="wx">${h[3]} ${h[2]}</span>`:'')+emb.map(e=>`<span class="wx" style="border-color:#c5473a">🚫 ${CTRY[e.a][1]}⇄${CTRY[e.b][1]} ambargo</span>`).join('')+dis.slice(0,3).map(c=>`<span class="wx" style="border-color:#c5473a">🌋 ${C(+c).n}</span>`).join('')+`<span class="wx">🌍 ${new Set(Object.keys(S.hubs).map(x=>C(+x).cc)).size} ülke</span><span class="wx">📈 Enflasyon %${(S.infl*100).toFixed(1)}</span>`;
 return `<div class="row" style="flex-wrap:wrap;margin-bottom:6px">${info}</div>`+_home()};

// ---------- HARİTA: gece/gündüz, hava, afet, Mars ----------
const _drawMap=drawMap;
drawMap=function(){_drawMap();const cv=document.getElementById('mapc');if(!cv)return;const x=cv.getContext('2d'),w=cv.clientWidth,h=cv.clientHeight,f=S.t%1,light=.5+.5*Math.cos(2*Math.PI*(f-.5));
 x.fillStyle=`rgba(0,6,25,${((1-light)*.42).toFixed(3)})`;x.fillRect(0,0,w,h);const now=performance.now()/1000;
 for(const r in S.wx){const wv=S.wx[r];if(!(wv.u>S.day))continue;CITIES.forEach(c=>{if(c.reg!==r||c.i%2)return;const p=proj(c.lon,c.lat,cv);if(p[0]<0||p[0]>w||p[1]<0||p[1]>h)return;
  for(let k=0;k<5;k++){const ox=((k*37+now*(wv.k==='snow'?8:30))%30)-15,oy=((k*23+now*(wv.k==='snow'?10:45))%30)-15;x.fillStyle=wv.k==='snow'?'rgba(255,255,255,.8)':wv.k==='fog'?'rgba(200,210,220,.25)':'rgba(120,170,255,.7)';
   if(wv.k==='fog'){x.beginPath();x.arc(p[0]+ox,p[1]+oy,6,0,7);x.fill()}else x.fillRect(p[0]+ox,p[1]+oy,wv.k==='snow'?2:1,wv.k==='snow'?2:5)}})}
 for(const c in S.dis){if(S.dis[c]<=S.day)continue;const p=proj(C(+c).lon,C(+c).lat,cv);x.strokeStyle=`rgba(255,80,60,${.5+.5*Math.sin(now*4)})`;x.lineWidth=2;x.beginPath();x.arc(p[0],p[1],10+4*Math.sin(now*4),0,7);x.stroke();x.lineWidth=1}
 const mp=proj(C(MARS).lon,C(MARS).lat,cv);x.fillStyle='#c1440e';x.beginPath();x.arc(mp[0],mp[1],9,0,7);x.fill();x.fillStyle='#fca5a5';x.font='11px system-ui';x.fillText('Mars (uzay)',mp[0]+11,mp[1]+4);
 if(EDITPICK){x.fillStyle='rgba(244,191,69,.9)';x.font='bold 13px system-ui';x.fillText(tx('📍 Yeni şehir için haritaya dokun'),12,22)}};

// ====================== İZOMETRİK ŞUBE GÖRÜNÜMÜ ======================
function isoScene(i){const b=S.bld[i]||{lvl:1,m:{}},s=6,ox=110,oy=62,P=(x,y,z)=>[(ox+(x-y)*s*.866).toFixed(1),(oy+(x+y)*s*.5-z*s).toFixed(1)],poly=(pts,f)=>`<polygon points="${pts.map(p=>P(...p).join(',')).join(' ')}" fill="${f}" stroke="rgba(0,0,0,.25)" stroke-width=".5"/>`;
 const box=(x,y,z,w,d,h,c)=>poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],c[0])+poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],c[1])+poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],c[2]);
 const tw=4+(b.lvl>5?1:0),th=2+b.lvl*1.6;let g=poly([[-2,-2,0],[16,-2,0],[16,16,0],[-2,16,0]],'#1d4a3f')+poly([[-2,6,0],[16,6,0],[16,8,0],[-2,8,0]],'#3a4a50');
 if(S.wh[i])g+=box(8,0,0,5,4,2+S.wh[i].lvl*.3,['#a3a3a3','#6b6b6b','#858585']);
 if(S.fact[i])g+=box(9,9,0,4,4,2.5,['#b45309','#7c2d12','#92400e'])+box(12,9,2.5,.8,.8,3,['#666','#444','#555']);
 if(termL(i,'p')||S.crane[i])g+=box(0,10,0,.6,.6,6,['#f59e0b','#b45309','#d97706'])+poly([[0,10,6],[6,10,6],[6,10.6,6],[0,10.6,6]],'#f59e0b')+box(4,11,0,2,1.5,1,['#e05d5d','#8b2c2c','#b03a3a']);
 if(termL(i,'a'))g+=box(4,11.5,0,4,3,1.5,['#cbd5e1','#64748b','#94a3b8']);
 if(b.m.charge||b.m.park)g+=poly([[5,4,0],[7.5,4,0],[7.5,6,0],[5,6,0]],'#555');
 S.veh.filter(v=>v.city===i&&v.st!=='move').slice(0,5).forEach((v,k)=>{g+=box(-1.5+k*2.6,6.3,0,1.6,.9,.8,[M[v.m].col,'#222','#444'])});
 g+=box(0,0,0,tw,tw,th,['#5c8a99','#2a4f5c','#3b6b7a']);
 for(let f=.8;f<th-.5;f+=1.2)g+=poly([[.4,tw,f],[tw-.4,tw,f],[tw-.4,tw,f+.5],[.4,tw,f+.5]],'#9fd8ff')+poly([[tw,.4,f],[tw,tw-.4,f],[tw,tw-.4,f+.5],[tw,.4,f+.5]],'#7fb8df');
 if(b.m.heli)g+=poly([[.5,.5,th+.05],[tw-.5,.5,th+.05],[tw-.5,tw-.5,th+.05],[.5,tw-.5,th+.05]],'#facc15');
 if(b.m.solar)g+=poly([[0,0,th+.1],[2,0,th+.1],[2,1.5,th+.1],[0,1.5,th+.1]],'#1e40af');
 return `<svg viewBox="0 0 220 150" style="width:220px;height:150px;background:linear-gradient(#0f2a3a,#0b1d24);border-radius:12px;flex-shrink:0">${g}<text x="6" y="144" font-size="8" fill="#8aa6b1">${BLV[b.lvl-1]}${S.wh[i]?' · depo':''}${S.fact[i]?' · fabrika':''}${termL(i,'p')?' · liman':''}${termL(i,'a')?' · kargo':''}</text></svg>`}
// ====================== MARS KOLONİSİ EKRANI ======================
SCR.mars=()=>{if(!S.mega.space)return `<div class="empty">🔴 Mars kolonisine ulaşmak için önce "Uzay limanı" mega projesini tamamla (Ar-Ge: Uzay lojistiği, Seviye 12).<br><br><span class="btn" onclick="go('mega')">Mega projeler</span></div>`;
 const m=S.mars,l=marsLvl(),nx=MLV[l]||0,own=S.hubs[MARS],domes=1+l+(m.b.hab?2:0);
 let sc='';for(let k=0;k<domes;k++){const x=25+(k*41)%170,y=118-(k%3)*8;sc+=`<ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="rgba(180,220,255,.35)" stroke="#cfe3ea"/><rect x="${x-10}" y="${y}" width="20" height="5" fill="#8b3a1a"/>`}
 if(m.b.farm)sc+='<ellipse cx="225" cy="125" rx="22" ry="9" fill="rgba(80,200,120,.45)" stroke="#86efac"/>';if(m.b.solar)sc+=[0,1,2,3].map(k=>`<rect x="${255+k*14}" y="112" width="11" height="5" fill="#1e40af"/>`).join('');
 if(m.b.mine)sc+='<polygon points="300,130 320,100 340,130" fill="#5b2a14"/><rect x="316" y="92" width="3" height="10" fill="#aaa"/>';if(m.b.ramp)sc+='<rect x="350" y="80" width="6" height="40" fill="#e5e7eb"/><polygon points="347,80 353,66 359,80" fill="#ef4444"/>';
 return `<div class="card" style="padding:0;overflow:hidden"><svg viewBox="0 0 380 140" style="width:100%;display:block"><defs><linearGradient id="msk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1a10"/><stop offset="1" stop-color="#c1440e"/></linearGradient></defs><rect width="380" height="140" fill="url(#msk)"/><circle cx="320" cy="30" r="8" fill="#fde68a" opacity=".7"/><path d="M0 110 Q60 95 120 108 T240 104 T380 110 V140 H0Z" fill="#9a3412"/>${sc}${m.dust>S.day?'<rect width="380" height="140" fill="rgba(200,120,60,.45)"/>':''}</svg></div>
 <div class="grid g4" style="margin-top:8px"><div class="card"><div class="lbl">Koloni</div><b style="font-size:17px">${MLN[l-1]}</b></div><div class="card"><div class="lbl">Nüfus</div><b style="font-size:17px">${fn(m.pop)}</b>${nx?`<br><span class="mu">Sonraki: ${fn(nx)}</span>`:''}</div><div class="card"><div class="lbl">Ödeme bonusu</div><b style="font-size:17px">+%${Math.round(15*(l-1)+(m.b.farm?20:0))}</b></div><div class="card"><div class="lbl">Hava</div><b>${m.dust>S.day?'🌪️ Toz fırtınası · '+(m.dust-S.day)+' gün':'☀️ Açık hava'}</b></div></div>
 <div class="mu" style="margin:6px 0">Mars'a her teslimat koloniyi büyütür; koloni büyüdükçe Mars işleri daha kârlı olur. Üs modülleri için Mars şubesi gerekir.</div>
 ${own?'':`<span class="btn ${S.cash<C(MARS).cost?'dis':''}" onclick="buyHub(MARS);render()">🏢 Mars şubesi aç (${fc(C(MARS).cost)})</span>`}
 <h2>Üs modülleri</h2><div class="grid g2">${MB.map(x=>`<div class="li" style="${m.b[x[0]]?'border-color:#1f6d52':''}"><div class="f"><b>${x[2]} ${x[1]}</b><span>${x[4]}</span></div>${m.b[x[0]]?'<span class="tag a">✓</span>':`<span class="btn sm ${!own||S.cash<x[3]?'dis':''}" onclick="marsMod('${x[0]}')">${fc(x[3])}</span>`}</div>`).join('')}</div>`};
function marsMod(k){const x=MB.find(y=>y[0]===k);if(!S.hubs[MARS]||S.mars.b[k]||S.cash<x[3])return;capex(x[3]);S.mars.b[k]=1;log('🔴 Mars üssüne '+x[1]+' kuruldu.','a');sfx('buy');render()}
// ====================== SENARYOLAR, BAŞARIMLAR ======================
const STORYCH=[[()=>S.tot.del>=3,'3 teslimat yap','Deden sana küçük bir kamyon ve bir ofis bıraktı. "Önce müşterinin güvenini kazan" derdi. İlk üç teslimatını yap.'],
 [()=>Object.keys(S.hubs).length>=2,'İkinci şubeni aç','Müşteriler memnun! Şimdi büyüme zamanı: başka bir şehirde şube aç.'],[()=>S.veh.length>=10,'10 araca ulaş','Talep patlıyor. Filonu 10 araca çıkar.'],
 [()=>Object.keys(S.hubs).some(h=>C(+h).cc!=='TR'),'Yurt dışında şube aç','Sınırların ötesine geç! Yabancı bir ülkede şube aç; döviz kurlarına dikkat.'],[()=>netWorth()>=1e8,'100 M $ net değere ulaş','Son bölüm: dedenin hayalini gerçekleştir ve 100 M $ değerinde bir dev ol.']];
function storyStep(){while(S.ch<5&&STORYCH[S.ch][0]()){S.ch++;addTL('📖 Hikâye bölüm '+S.ch+' tamamlandı');if(S.ch<5)openM('📖 Bölüm '+(S.ch+1),`<div>${STORYCH[S.ch][2]}</div><b class="gd">Hedef: ${STORYCH[S.ch][1]}</b>`)}return S.ch>=5}
SCN.push(
 {id:'career',n:'Kariyer: Şoförden patrona',d:'Tek bir eski kamyon ve 20 B $ ile başla. 5 yılda 30 araçlık filoya ulaş.',days:1800,rw:50e6,setup:()=>{S.cash=20e3;newV(M.find(m=>m.brand==='Fort Trucks'&&m.tier===0).id,0,{cond:60,bought:-900})},goal:()=>S.veh.length>=30,prog:()=>S.veh.length+'/30 araç'},
 {id:'story',n:'Hikâye modu: Dedemin mirası',d:'Dedenin küçük nakliye firmasını devral ve 5 bölümde dünya devine dönüştür.',days:3600,rw:100e6,setup:()=>{S.ch=0;S.cash=300e3;setTimeout(()=>openM('📖 Bölüm 1',`<div>${STORYCH[0][2]}</div>`),600)},goal:()=>storyStep(),prog:()=>'Bölüm '+Math.min(5,S.ch+1)+'/5: '+STORYCH[Math.min(4,S.ch)][1]},
 {id:'history',n:'Tarihî mod: 1960\'tan bugüne',d:'1960\'ta başla; yeni araç modelleri yıllar geçtikçe çıkar (1 yıl = 120 gün). 2026\'ya kadar 1 Mr $ net değere ulaş.',days:(2026-1960)*120,rw:200e6,goal:()=>netWorth()>=1e9,prog:()=>'Yıl '+yearNow()+' · '+fc(netWorth())+' / 1 Mr $'},
 {id:'mars',n:'Fantastik: Mars lojistiği',d:'Uzay limanın İstanbul\'da hazır! Mars kolonisine 30 sefer tamamla.',days:1440,rw:1e9,setup:()=>{S.cash=3e9;S.xp=lvlXp(12);['tele','route','ai','airship','space'].forEach(t=>S.tech[t]=1);S.mega.space={c:0,inv:9e8}},goal:()=>(S.tot2.dc.rocket||0)>=30,prog:()=>(S.tot2.dc.rocket||0)+'/30 Mars seferi'},
 {id:'city',n:'Şehir içi: İstanbul kuryesi',d:'Sadece Türkiye haritası. Kurye ağınla 2 yılda 5 M $ şehir içi dağıtım geliri elde et.',days:720,rw:5e6,setup:()=>{S.scope='tr';for(let i=0;i<3;i++)newV(M.find(m=>m.cat==='van'&&m.tier===1).id,0)},goal:()=>(S.tot.parcel||0)>=5e6,prog:()=>fc(S.tot.parcel||0)+' / 5 M $'},
 {id:'blitz',n:'Hızlı mod: 60 gün',d:'60 günde olabildiğince yüksek net değere ulaş ve rekorunu kır (15 dakikalık oturum).',days:60,rw:0,goal:()=>false,prog:()=>'Net değer '+fc(netWorth())+' · rekor '+fc(OPT.blitz||0)});
addCustomScn();
const _scnCheck=scnCheck;scnCheck=function(){if(S.scn==='blitz'&&!S.scnDone&&S.day>=60){S.scnDone='win';const sc=netWorth(),rec=sc>(OPT.blitz||0);if(rec){OPT.blitz=sc;saveOpt()}openM('⏱️ Hızlı mod bitti',`<div class="big" style="font-size:22px">${fc(sc)}</div><div>${rec?'🏆 Yeni rekor!':'Rekorun: '+fc(OPT.blitz)}</div>`);return}_scnCheck()};
ACH.push(['world5','🌍','Dünya şirketi','5 farklı ülkede şube aç',()=>new Set(Object.keys(S.hubs).map(h=>C(+h).cc)).size>=5,5e6],['bld10','🏙️','Gökdelen','Bir ofisi 10. seviyeye çıkar',()=>Object.values(S.bld).some(b=>b.lvl>=10),20e6],
 ['mars1','🚀','Kızıl gezegen','Mars\'a teslimat yap',()=>(S.tot2.dc.rocket||0)>=1,100e6],['ceo5','👔','Efsane CEO','CEO seviye 5',()=>S.ceo.lvl>=5,3e6],['fx1','💱','Döviz ustası','Döviz hesabında 1 M $ tut',()=>Object.keys(S.fxw).reduce((s,k)=>s+S.fxw[k]/rate(k),0)>=1e6,500e3],
 ['mega1','🏗️','Mega proje','İlk mega projeni tamamla',()=>Object.keys(S.mega).length>0,10e6],['design1','🧪','Mühendis','Kendi araç modelini tasarla',()=>S.custom.length>0,2e6],['parcel1','📦','Son kilometre','Şehir içi dağıtımdan 1 M $ kazan',()=>(S.tot.parcel||0)>=1e6,1e6]);

// ====================== YENİ OYUN ======================
Object.assign(ND,{scope:'world',iron:0,rt:0});
newDlg=function(n){openM('🏁 Yeni şirket',`<input id="cn" placeholder="Şirket adı (ör. Anadolu Lojistik)" maxlength="28" value="${esc(ND.name)}" oninput="ND.name=this.value">
 <b>Senaryo</b>${SCN.map(s=>`<div class="li" onclick="ND.scn='${s.id}';newDlg(${n})" style="${ND.scn===s.id?'border-color:var(--gd)':''}"><div class="f"><b>${ND.scn===s.id?'🔘':'⚪'} ${s.n}</b><span>${s.d}</span></div></div>`).join('')}
 <b>Zorluk</b><div class="row" style="flex-wrap:wrap">${Object.keys(DIF).map(k=>`<span class="btn sm ${ND.dif===k?'':'s'}" onclick="ND.dif='${k}';newDlg(${n})">${DIF[k][0]}</span>`).join('')}</div>
 <b>Harita</b><div class="row" style="flex-wrap:wrap">${Object.keys(SCOPES).map(k=>`<span class="btn sm ${ND.scope===k?'':'s'}" onclick="ND.scope='${k}';newDlg(${n})">${SCOPES[k][0]}</span>`).join('')}</div>
 <b>Seçenekler</b><label class="row"><input type="checkbox" style="width:auto" ${ND.iron?'checked':''} onchange="ND.iron=this.checked?1:0"> 🔥 Ironman (durdurma yok, olaylar daha sert, +%50 XP)</label>
 <label class="row"><input type="checkbox" style="width:auto" ${ND.rt?'checked':''} onchange="ND.rt=this.checked?1:0"> ⏱ Gerçek zamanlı mod (1 oyun günü = 1 gerçek gün)</label>
 <span class="btn" onclick="closeM();newGame((ND.name||'').trim().toLocaleUpperCase('tr-TR'),${n},ND.scn,ND.dif);go('home')">Şirketi kur 🚀</span>`)};
const _newGame=newGame;
newGame=function(name,slot,scn,dif){_newGame(name,slot,scn,dif);if(scn!=='city')S.scope=ND.scope||'world';S.iron=ND.iron||0;S.realtime=ND.rt||0;if(S.iron)S.speed=1;
 S.con=S.con.filter(c=>feas(c.cat,c.o,c.d));for(let i=0;i<5;i++)genCon(true);addTL('🏁 '+S.name+' kuruldu');save()};
setSpd=function(s){if(S.iron&&s===0)return toast('Ironman modunda durdurma yok');S.speed=s};
function loginReward(){const d=new Date().toDateString();if(OPT.lastLogin===d||!S)return;const y=new Date(Date.now()-864e5).toDateString();OPT.streak=OPT.lastLogin===y?(OPT.streak||0)+1:1;OPT.lastLogin=d;saveOpt();
 const day=((OPT.streak-1)%7)+1,rw=Math.round((20e3+level()*level()*5e3)*day*(day===7?2:1));S.cash+=rw;log('🎁 Günlük giriş ödülü (seri '+OPT.streak+'. gün): +'+fc(rw),'y');toast('🎁 Günlük ödül: +'+fc(rw))}
const _contSlot=contSlot;contSlot=function(n){_contSlot(n);loginReward()};
const _delSlot=delSlot;delSlot=function(n){const i=slotInfo(n);if(i&&i.iron&&!i.scnDone){if(!confirm(tx('Ironman kaydı! Yine de silinsin mi?')))return}_delSlot(n)};

// ====================== BAŞLAT ======================
(function(){try{const o=localStorage.getItem('lojistik_save');if(o&&!localStorage.getItem(slotKey(1))){localStorage.setItem(slotKey(1),o);OPT.slot=1;saveOpt()}if(o)localStorage.removeItem('lojistik_save')}catch(e){}})();
if(OPT.anim===undefined)OPT.anim=1;
if(OPT.slot&&load(OPT.slot)){go('home');offline();loginReward()}else startScreen();
requestAnimationFrame(loop);
