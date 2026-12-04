'use strict';
// ====================== VERİ ======================
const DIVS={loj:['Lojistik','🚚',['truck','train','ship','plane','bus','ferry','pax','barge','airship','rocket','van','term','mega']],per:['Perakende','🏪',['biz']],tel:['Telekom & Kargo','📱',['gsm','kargo']],
 fin:['Finans','🏦',['bank','insco']],ene:['Enerji & Tarım','⚡',['energy','farm']],med:['Medya & Spor','📺',['media','club']]};
const BOARDM=[['Eski merkez bankacısı','🏦','Kredi faizi -%10'],['Emekli general','🎖️','Hırsızlık ve korsan riski -%15'],['Eski bakan','🏛️','Seçimlerde +3 oy'],['Ünlü pazarlamacı','📣','Kampanyalar -%15'],['Teknoloji gurusu','💻','Ar-Ge puanı +%20'],['Lojistik efsanesi','🧭','Sefer hızı +%2']];
const PATS=[['Aerodinamik dorse','fuel','Yakıt -%2'],['Akıllı paketleme','dmg','Kargo hasarı -%30'],['Hızlı yükleme sistemi','load','Yükleme süresi -%10'],['Batarya kimyası','ev','Elektrikli enerji -%10'],['Rota algoritması','spd','Sefer hızı +%2'],['Soğuk zincir sensörü','frigo','Frigorifik işler +%5'],['Liman otomasyonu','port','Liman kuyruğu -%30'],['Yorgunluk izleme','fat','Kaza riski -%10']];
const LUX=[['house','Şehir evi','🏠',2e6,3,5],['villa','Deniz kenarı villa','🏖️',10e6,8,12],['manor','Malikâne','🏰',50e6,20,20],['car','Lüks sedan','🚘',150e3,1,2],['sport','Spor araba','🏎️',400e3,3,4],['yacht','Yat','🛥️',20e6,12,25],['jet','Özel jet','🛩️',60e6,18,15],['art','Sanat koleksiyonu','🖼️',5e6,6,3]];
const CSRP=[['school','Okul','🏫',2e6,3,10],['park','Park','🌳',800e3,1,5],['lib','Kütüphane','📚',1.2e6,2,6],['hosp','Hastane bağışı','🏥',5e6,4,12],['sport','Spor tesisi','🏟️',3e6,2,8]];
const ENP={solar:['Güneş santrali','☀️',40e6,50],wind:['Rüzgâr santrali','🌬️',60e6,80],hydro:['Hidroelektrik','💧',120e6,150]};
const FARMS={wheat:['Buğday tarlası','🌾',3e6,0,800],cotton:['Pamuk tarlası','🧶',4e6,1,120],olive:['Zeytinlik','🫒',6e6,9,40],coffee:['Kahve plantasyonu','☕',8e6,4,60]};
const TEAMS=['Boğaziçi SK','Anadolu FK','Ege Yıldız','Karadeniz Gücü','Başkent United','Akdeniz FC','Trakya SK','Kapadokya FK','Fırat Spor'];
const PN1=['Emre','Arda','Kerem','Mert','Burak','Can','Lucas','Mateo','Ivan','Yusuf','Ali','Kaan','Deniz','Omar','Luca','Hakan'],PN2=['Demir','Kaya','Yıldız','Silva','Petrov','Rossi','Aydın','Koç','Şahin','Müller','Garcia','Öztürk'];
const IDXC=[['Teknova','💻',.03],['Enerpa','⚡',.02],['Gıdasan','🍞',.012],['Fintaş','🏦',.02],['Otomak','🚗',.025],['Havaport','✈️',.03],['İnşaturk','🏗️',.03],['Medyakom','📺',.025],['Kimyasan','🧪',.02],['Tekstilsan','🧵',.018]];
const ADV=[['Selin','💹','Finans danışmanı','temkinli'],['Mert','🧭','Operasyon danışmanı','pratik'],['Leyla','🏛️','Siyaset danışmanı','kurnaz'],['Can','📣','Pazarlama danışmanı','enerjik']];
const CHAIN=[['İlk adımlar','5 teslimat yap',()=>S.tot.del>=5,100e3],['Perakendeye giriş','İlk işletmeni aç',()=>S.biz.length>=1,300e3],['Sınır ötesi','Yurt dışında şube aç',()=>myCountries().length>=2,1e6],
 ['Holding','Bir şirket grubuna CEO ata',()=>Object.values(S.hold.ceo).some(x=>x),2e6],['Halkın adamı','Bir sosyal sorumluluk projesi yap',()=>Object.keys(S.csr).length>0,1e6],['Siyasete giriş','Bir partiye katıl',()=>S.pol.party>=0,500e3],
 ['Mucit','İlk patentini al',()=>S.lab.pat.length>=1,3e6],['Medya patronu','Medya şirketi kur',()=>S.media.on,5e6],['Şampiyonluk','Kulübünle lig şampiyonu ol',()=>(S.club&&S.club.tro||0)>=1,20e6],['Zirve','Cumhurbaşkanı seçil',()=>!!S.pres,500e6]];
const ENC=[['Navlun','Bir yükün taşınması karşılığında ödenen ücret.'],['TEU','20 feet eşdeğer konteyner birimi; gemi kapasitesi ölçüsü.'],['FEU','40 feet konteyner, 2 TEU eder.'],['CMR','Uluslararası karayolu taşıma senedi.'],['Konşimento (B/L)','Deniz taşımacılığında yükün sahiplik belgesi.'],
 ['AWB','Hava yolu konşimentosu (Air Waybill).'],['CIM','Uluslararası demiryolu taşıma senedi.'],['ADR','Tehlikeli maddelerin karayolu taşımacılığı anlaşması.'],['Incoterms','Alıcı ve satıcının sorumluluklarını belirleyen uluslararası teslim şekilleri (EXW, FOB, CIF, DAP, DDP…).'],
 ['EXW','İş yerinde teslim: tüm taşıma riski alıcıda.'],['FOB','Gemide teslim: yük gemiye yüklenince risk alıcıya geçer.'],['CIF','Mal bedeli, sigorta ve navlun satıcıya ait.'],['DDP','Gümrük vergileri ödenmiş teslim: tüm sorumluluk satıcıda.'],['Demuraj','Konteyner/geminin serbest süreyi aşması halinde ödenen ceza.'],
 ['Cross-dock','Yükün depoda bekletilmeden doğrudan başka araca aktarılması.'],['Hub & spoke','Merkez üs ve ona bağlı kollardan oluşan ağ modeli.'],['Son mil (last mile)','Teslimatın son, müşteriye ulaşan halkası; en pahalı kısım.'],['FTL / LTL','Komple araç yükü / parsiyel yük.'],
 ['JIT','Tam zamanında üretim: stok tutmadan, ihtiyaç anında tedarik.'],['Soğuk zincir','Gıda ve ilacın üretimden tüketime kesintisiz soğutulması.'],['Palet','Yüklerin forkliftle taşınmasını sağlayan platform (Euro palet 80×120 cm).'],['Antrepo','Gümrük vergisi ödenmeden malların bekletildiği gözetimli depo.'],
 ['Transit','Bir ülkeden geçip başka ülkeye giden yük; vergisiz geçiş rejimi.'],['Konsolidasyon','Farklı göndericilerin yüklerini tek sevkiyatta birleştirme.'],['Tersine lojistik','İade ve geri dönüşüm ürünlerinin geri toplanması.']];

// ====================== KAYIT ======================
const _mig3=mig;
mig=function(){_mig3();const D6={hold:{ceo:{},bonus:{},prev:{},mon:{},board:[]},truce:{},ally:{},rpw:{},lab:{sci:0,pts:0,pat:[],sw:0},compl:[],sup:{},lic:{},quota:{},csr:{},rw:{},secco:{},lock:{},flood:{},rob:{},sat:0,hsr:[],
  life:{it:[]},fam:{sp:null,kids:[],gen:1},ceoAge:35,stress:20,sick:0,fame:5,bank:{on:0,dep:0,loans:0,dr:.03,lr:.12},insco:{on:0,pol:0,pr:1},air:{on:0,mem:0},energy:{},farms:[],media:{on:0,aud:0},club:null,idx:null,idxOwn:{},
  mayor:null,mayorNext:720,mayorCand:null,pres:0,presNext:1800,presCand:0,boy:{},ecri:null,chain:0,wr:[],aim:{fleet:0,biz:0,fin:0,staff:0},sq:null,puz:{},
  cultD:-99,auditD:-99};
 for(const k in D6)if(S[k]===undefined)S[k]=D6[k];if(!S.idx)S.idx=IDXC.map(c=>({p:rnd(20,150),h:[]}))};

// ====================== KANCALAR ======================
const patOn=k=>S.lab.pat.some(p=>PATS[p.i][1]===k);
const brdOn=i=>S.hold.board.includes(i);
const _fc3=fuelCost;fuelCost=function(v,d,a){let x=_fc3(v,d,a);const c=M[v.m].cat;if(hasT('eship')&&['ship','ferry','barge'].includes(c))x*=.4;if(hasT('h2plane')&&['plane','pax','airship'].includes(c))x*=.5;
 if(patOn('fuel'))x*=.98;if(M[v.m].fp){if(patOn('ev'))x*=.9;if(Object.keys(S.energy).length)x*=.7}return x};
const _ld3=legDays;legDays=function(v,a,b){let d=_ld3(v,a,b);if(patOn('spd'))d/=1.02;if(brdOn(5))d/=1.02;d/=1+.02*Math.min(3,S.lab.sw);
 const c=M[v.m].cat;if(c==='train'&&S.hsr.some(h=>(h.a===a&&h.b===b)||(h.a===b&&h.b===a)))d/=1.5;if(['truck','bus','van'].includes(c)&&(S.rw[a]>S.day||S.rw[b]>S.day||S.prot[a]>S.day)&&!S.altR)d+=.3;if(patOn('load'))d-=CATS[c].load*.1;return Math.max(.05,d)};
const _feas3=feas;feas=function(cat,a,b,m){if(a!==b&&(S.lock[a]>S.day||S.lock[b]>S.day))return false;if(a!==b&&CATS[cat]&&CATS[cat].sea&&(S.flood[a]>S.day||S.flood[b]>S.day))return false;return _feas3(cat,a,b,m)};
const _int3=interest;interest=function(){return _int3()*(S.bank.on?.7:1)*(brdOn(0)?.9:1)};
const _ins3=insMonth;insMonth=function(){return _ins3()*(S.insco.on?.5:1)};
const _run3=runAd;runAd=function(k){const a=ADS.find(x=>x[0]===k),d=(S.media.on?.3:0)+(brdOn(3)?.15:0);if(d&&!adOn(k)&&S.cash>=a[3]*(1-d)){S.cash+=a[3]*d;S.dCost-=a[3]*d}_run3(k)};
const _vs3=voteShare;voteShare=function(){return cl(_vs3()+(S.media.on?5:0)+S.fame*.08+Object.values(S.csr).flat().length*.6+(brdOn(2)?3:0)+(S.mayor!=null?4:0),1,90)};
const _pax3=paxLoad;paxLoad=function(cat){return cl(_pax3(cat)*(cat==='pax'&&S.air.on?1+Math.min(.25,S.air.mem/4e6):1),.05,1)};
const _pm3=payMul;payMul=function(cat){return _pm3(cat)*(S.sick>S.day?.95:1)*(Object.values(S.rpw).some(u=>u>S.day)?.95:1)};
const _vok3=vOk;vOk=function(v,cat,tons,eq,a,b){if(!_vok3(v,cat,tons,eq,a,b))return false;return true};
const _dec3=decorate;decorate=function(c,st){_dec3(c,st);if(patOn('frigo')&&c.eq==='frigo')c.pay=Math.round(c.pay*1.05);
 if(crisisOn('pandemic')&&(c.cargo==='İlaç'||c.eq==='frigo'))c.pay=Math.round(c.pay*1.5);if(LICG.includes(c.cargo)&&C(c.fo).cc!==C(c.fd).cc)c.lic=1};
const LICG=['Akaryakıt','Kimyasal','Tehlikeli madde','Elektronik'];
const _el3=eligible;eligible=function(c){if(c.lic){const cc=C(c.fo).cc;if(!S.lic[cc]||S.lic[cc]<=S.day||(S.quota[cc]||0)+c.tons>8000)return []}return _el3(c)};
const _as3=assign;assign=function(cid,vid){const c=S.con.find(x=>x.id===cid);if(c&&c.lic){const cc=C(c.fo).cc;S.quota[cc]=(S.quota[cc]||0)+c.tons}_as3(cid,vid)};
const _biz3=bizCalc;bizCalc=function(b){const r=_biz3(b),c=C(b.c),mo=Math.floor(S.day/30)%12,sum=mo>=5&&mo<8,win=mo===11||mo<2;let f=1;
 if(['hotel','cafe','rest'].includes(b.k)&&(c.ind==='Turizm'||c.port))f*=sum?1.3:win?.85:1;if(S.boy[c.cc]>S.day)f*=.7;if(b.k==='pharm'&&crisisOn('pandemic'))f*=2;f*=1+cscore(b.c)/400;if(S.mayor===b.c)f*=1.05;
 if(S.sup[b.id]!=null&&S.wh[S.sup[b.id]])f*=1.06;r.rev*=f;r.prof=r.prof+(f-1)*r.rev/f*BIZ[b.k][3];return r};
const _ncon=nextLeg;nextLeg=function(v){_ncon(v);if(v.st!=='move'||!v.leg)return;const L=v.leg,c=M[v.m].cat;
 if(['truck','bus','van'].includes(c)&&LEZ(L.b)&&(S.day-v.bought>1800||M[v.m].tier===0)&&!M[v.m].fp){const f=800*cpi();spend(f);v.spent+=f;S.tot.lez=(S.tot.lez||0)+f}
 if(['truck','bus','van'].includes(c)&&S.altR&&(S.rw[L.a]>S.day||S.rw[L.b]>S.day)){spend(3e3);v.spent+=3e3}
 if(L.inc==='pir'&&(brdOn(1)||S.secco[C(L.a).cc])&&R()<.15)L.inc=null;if(L.inc==='acc'&&patOn('fat')&&R()<.1)L.inc=null};
const LEZ=i=>popOf(i)>8&&incF(C(i).cc)>=.6;
function crime(i){const x=Math.sin(i*7.77)*1e4;return Math.round(cl(20+(x-Math.floor(x))*40+popOf(i)*1.2-incF(C(i).cc)*10,5,95))}
function cscore(i){let s=0;if(S.hubs[i])s+=10;const b=S.bld[i];if(b)s+=b.lvl*3;s+=S.biz.filter(x=>x.c===i).length*4+S.props.filter(p=>p.c===i).length*3;(S.csr[i]||[]).forEach(k=>s+=CSRP.find(x=>x[0]===k)[5]);if(S.mayor===i)s+=15;return Math.min(100,s)}
const _cases3=casesDaily;casesDaily=function(){S.cases.filter(k=>k.pl&&k.d&&S.day>=k.d).forEach(k=>{if(R()<caseWin()){earn(k.amt);log('⚖️ Davayı kazandın: '+k.t+' +'+fc(k.amt),'a');S.tot.patwin=(S.tot.patwin||0)+1}else{spend(k.amt*.1);log('⚖️ Davayı kaybettin: '+k.t,'r')}k.d=-1});
 S.cases=S.cases.filter(k=>k.d!==-1);_cases3()};

// ====================== GÜNLÜK ======================
const _daily4=daily;
daily=function(){const before={};for(const d in DIVS)before[d]=DIVS[d][2].reduce((s,k)=>s+(S.rcat[k]||0),0);_daily4();lifeDaily(before)};
function lifeDaily(before){const d=S.day,mon=d%30===0;
 // holding CEO'ları
 for(const k in DIVS){const now=DIVS[k][2].reduce((s,x)=>s+(S.rcat[x]||0),0),delta=now-before[k],ceo=S.hold.ceo[k];S.hold.mon[k]=(S.hold.mon[k]||0)+delta;
  if(ceo&&delta>0){const g=delta*.03*ceo.sk;earn(g)}
  if(mon&&ceo){const b=Math.max(0,S.hold.mon[k])*(S.hold.bonus[k]||0);spend(ceo.sal+b);ceo.loy=cl(ceo.loy+((S.hold.bonus[k]||0)*300-2),0,100);if(ceo.loy<15&&R()<.3){log('👔 '+DIVS[k][0]+' CEO\'su '+ceo.n+' istifa etti!','r');S.hold.ceo[k]=null}S.hold.mon[k]=0}}
 if(mon)S.hold.board.forEach(()=>spend(25e3*cpi()));
 // Ar-Ge laboratuvarı
 const lb=S.lab;if(lb.sci){lb.pts+=lb.sci*(1+S.ceo.sk.vis*.1)*(brdOn(4)?1.2:1);if(mon)spend(lb.sci*4e3*cpi());const need=100*(lb.pat.length+1);if(lb.pts>=need&&lb.pat.length<PATS.length){lb.pts-=need;const free=PATS.map((p,i)=>i).filter(i=>!lb.pat.some(x=>x.i===i));const i=pick(free);lb.pat.push({i,lic:[]});log('📜 Patent alındı: '+PATS[i][0]+' ('+PATS[i][2]+')','a');addTL('📜 Patent: '+PATS[i][0]);sfx('ach')}}
 if(mon){lb.pat.forEach(p=>p.lic.forEach(ri2=>{const r=S.rv[ri2];if(r&&!r.acq)earn(r.nw*.0004)}));if(lb.sw)earn(200e3*lb.sw*ECO[S.eco.i][1]*cpi());if(S.sat)earn(S.sat*1.5e6*cpi())}
 if(lb.pat.length&&R()<.004*lb.pat.length){const act=S.rv.map((r,i)=>i).filter(i=>!S.rv[i].acq);if(act.length){const i=pick(act),p=pick(lb.pat);S.cases.push({id:S.seq++,t:'Patent ihlali: '+PATS[p.i][0],opp:RIV[i][0],amt:Math.round(S.rv[i].nw*.03),d:0,pl:1});log('⚖️ '+RIV[i][0]+' patentini taklit etti! Dava açabilirsin.','y')}}
 if(!lb.pat.length&&S.lab.sci===0&&R()<.0015&&level()>=6){const act=S.rv.map((r,i)=>i).filter(i=>!S.rv[i].acq);if(act.length)addCase('Patent ihlali iddiası',RIV[pick(act)][0],ri(1,5)*1e6)}
 // ittifak & ateşkes
 S.rv.forEach((r,i)=>{if(S.ally[i]>d&&R()<.6)genCon()});
 // HSR, uydu, banka, sigorta, enerji, tarım, medya, havayolu
 S.hsr.forEach(h=>{const g=150e3*Math.sqrt(popOf(h.a)*popOf(h.b))/5*ECO[S.eco.i][1]*cpi();earn(g);S.rcat.mega=(S.rcat.mega||0)+g});
 const bk=S.bank;if(bk.on){const tgt=(1e8+Math.min(netWorth()*.05,3e9))*(.6+bk.dr*12)*(.7+S.rep/200)*(S.ecri&&S.ecri.k==='bank'&&S.ecri.u>d?.6:1);bk.dep+=(tgt-bk.dep)*.02;const dem=bk.dep*.8*cl(1.6-bk.lr*6,.2,1)*ECO[S.eco.i][1];bk.loans+=(Math.min(dem,bk.dep*.85)-bk.loans)*.05;
  const def=bk.loans*(S.eco.i===3?.0003:.00006)*(S.ecri&&S.ecri.k==='bank'&&S.ecri.u>d?3:1);const g=bk.loans*bk.lr/360-bk.dep*bk.dr/360-def-30e3*cpi();if(g>=0)earn(g);else spend(-g);S.rcat.bank=(S.rcat.bank||0)+g}
 const ic=S.insco;if(ic.on){ic.pol+=((5e4+Math.min(netWorth(),5e9)/5e3)*(.7+S.rep/200)*cl(1.6-.6*ic.pr,.2,1.2)-ic.pol)*.02;const prem=ic.pol*120*ic.pr/360*cpi(),claims=ic.pol*120/360*cpi()*rnd(.4,.9)*(Object.keys(S.dis).length?1.5:1)*(R()<.01?6:1);const g=prem-claims-20e3;if(g>=0)earn(g);else spend(-g);S.rcat.insco=(S.rcat.insco||0)+g}
 for(const cc in S.energy){const e=S.energy[cc];let mw=0;for(const k in e)mw+=ENP[k][3]*e[k]*(k==='solar'?(Math.floor(d/30)%12>=4&&Math.floor(d/30)%12<9?1.2:.7):k==='wind'?rnd(.5,1.3):1);const g=mw*24*70*incF(cc)*cpi()*(S.ecri&&S.ecri.k==='energy'?1.4:1);earn(g);S.rcat.energy=(S.rcat.energy||0)+g}
 const mo=Math.floor(d/30)%12;S.farms.forEach(f=>{const t=FARMS[f.k],harv=(f.k==='wheat'&&mo===6)||(f.k==='cotton'&&mo===9)||(f.k==='olive'&&mo===10)||(f.k==='coffee'&&mo===4);if(!harv||f.h===Math.floor(d/360))return;f.h=Math.floor(d/360);
  let q=t[4]*f.lvl*(S.drought&&S.drought.u>d&&S.drought.r===C(f.c).reg?.5:1);const w=S.wh[f.c];if(w){const free=Math.max(0,whCap(f.c)-whUsed(f.c)),put=Math.min(q,free);w.st[t[3]]=(w.st[t[3]]||0)+put;q-=put}if(q>0){const g=q*cprice(f.c,t[3]);earn(g);S.rcat.farm=(S.rcat.farm||0)+g}log('🌾 '+C(f.c).n+' '+t[0]+' hasadı: '+fn(t[4]*f.lvl)+' t','a')});
 if(S.media.on){S.media.aud+=((2e6+S.fame*1e5)-S.media.aud)*.02;const g=S.media.aud*.01*cpi()-25e3;if(g>=0)earn(g);else spend(-g);S.rcat.media=(S.rcat.media||0)+g}
 if(S.air.on){S.air.mem+=(S.veh.filter(v=>M[v.m].cat==='pax').length*2e5*(S.psat.pax/70)-S.air.mem)*.02;if(mon)spend(S.air.mem*.05)}
 // kulüp
 clubDaily();
 // borsa endeksi
 const shock=S.ecri&&S.ecri.u>d?-.004:0;S.idx.forEach((c,i)=>{c.p=Math.max(1,c.p*Math.exp((ECO[S.eco.i][1]-1)*.004+shock+IDXC[i][2]*gauss()));c.h.push(c.p);if(c.h.length>60)c.h.shift()});
 // yaşam: stres, yaş, aile, ün
 S.stress=cl(S.stress+S.veh.length/400+S.biz.length/100+(S.strike?1:0)+Math.min(1,S.cases.length*.1)-(S.life.it.length*.15)-(S.life.it.includes('yacht')?.5:0)-.8,0,100);
 if(S.stress>85&&S.sick<=d&&R()<.03){S.sick=d+10;spend(200e3);log('🤒 CEO aşırı stresten hastalandı! 10 gün dinlenmeli (ödemeler -%5).','r');toast('🤒 CEO hasta!')}
 if(d%360===0&&d>0){S.ceoAge++;S.fam.kids.forEach(k=>k.age++);if(S.fam.sp&&S.fam.kids.length<4&&R()<.35){const k={n:pick(FN),age:0,sk:ri(1,5)};S.fam.kids.push(k);log('👶 Bir çocuğun oldu: '+k.n+'!','a');addTL('👶 '+k.n+' doğdu')}}
 S.fame=cl(S.fame+((S.rep/2+Math.log10(Math.max(1,netWorth()))*2+(S.pol.mp?8:0)+(S.pol.min?10:0)+(S.club?S.club.tro*3:0)+S.life.it.reduce((s,k)=>s+LUX.find(x=>x[0]===k)[4],0)*.3)-S.fame)*.02,0,100);
 if(R()<.01&&S.fame>20)decision('🎙️ Medya daveti',[pick(['Popüler bir TV programı seni konuk etmek istiyor.','Ünlü bir dergi kapak röportajı istiyor.','Bir podcast yayıncısı hikâyeni anlatmanı istiyor.']),[['Kabul et (ün +6, stres +5)',()=>{S.fame=cl(S.fame+6,0,100);S.stress=cl(S.stress+5,0,100);S.tot.cover=(S.tot.cover||0)+1}],['Reddet',()=>{}]]]);
 // PR krizi, şikâyetler, denetim, boykot, protesto
 if(R()<.006)decision('📱 Sosyal medya fırtınası!',[pick(['Bir şoförünün trafikte kavga videosu viral oldu.','Bir müşteri hasarlı teslimat fotoğrafları paylaştı.','Mağazanda yaşanan bir tartışma gündem oldu.','Eski bir çalışan şirket hakkında iddialarda bulundu.']),
  [['🙏 Özür dile (itibar -2, 100 B $)',()=>{S.rep=cl(S.rep-2,0,100);spend(100e3)}],['🙅 İnkâr et (risk)',()=>{if(R()<.5)log('📱 İnkâr işe yaradı, gündem değişti.','a');else{S.rep=cl(S.rep-(S.media.on?6:12),0,100);log('📱 İnkâr ters tepti! İtibar düştü.','r')}}],['🤐 Sessiz kal (itibar -6)',()=>{S.rep=cl(S.rep-6,0,100)}]]]);
 if(R()<.08){const src=pick([['Geciken teslimat',CLIENTS[ri(0,CLIENTS.length-1)]],['Hasarlı ürün',CLIENTS[ri(0,CLIENTS.length-1)]],['Kaba personel','Bir müşteri'],['Uzun bekleme','Bir yolcu'],['Yanlış fatura',CLIENTS[ri(0,CLIENTS.length-1)]]]);S.compl.unshift({id:S.seq++,t:src[0],who:src[1],d:d});if(S.compl.length>12){S.compl.pop();S.rep=cl(S.rep-.5,0,100)}}
 if(S.auditD<d-60&&R()<.007)audit();
 if(S.rep<30&&R()<.01){const cc=pick(myCountries());if(cc){S.boy[cc]=d+ri(20,40);log('🪧 '+CTRY[cc][0]+' halkı şirketini boykot ediyor! İşletme talebi -%30.','r')}}
 if(R()<.004){const hs=Object.keys(S.hubs).map(Number);if(hs.length){const c=pick(hs);S.prot[c]=d+ri(3,7);log('🪧 '+C(c).n+' şubesi önünde protesto! Sevkiyatlar yavaşladı.','r')}}
 // yol çalışması, suç, kirlilik
 if(R()<.03){const hs=Object.keys(S.hubs).map(Number);if(hs.length){const c=pick(hs);S.rw[c]=d+ri(5,15);log('🚧 '+C(c).n+' şehrinde yol çalışması! Karayolu seferleri gecikebilir.','y')}}
 S.biz.forEach(b=>{if(R()<crime(b.c)/40000*(S.secco[C(b.c).cc]?.5:1)*(brdOn(1)?.85:1)){const l=BIZ[b.k][2]*.01;spend(l);log('🚨 '+C(b.c).n+' '+BIZ[b.k][0]+' soyuldu! Kayıp '+fc(l),'r')}});
 for(const cc in S.secco)if(S.secco[cc]){const g=30e3*incF(cc)*cpi();earn(g);S.rcat.biz=(S.rcat.biz||0)+g}
 // ekonomik kriz zinciri, pandemi, iklim
 if(!S.ecri||S.ecri.u<=d){if(R()<.002){const k=pick(['house','bank','fx','energy']);S.ecri={k,u:d+ri(60,150)};log({house:'🏚️ Konut balonu patladı! Daire satışları çöktü.',bank:'🏦 Büyük bir banka battı! Kredi piyasası dondu, ekonomi krizde.',fx:'💱 Döviz krizi! Bir ülkenin parası çöktü.',energy:'⚡ Enerji krizi! Elektrik fiyatları fırladı.'}[k],'r');
  if(k==='bank'){S.eco.i=3;S.eco.until=d+60}if(k==='fx'){const c=pick(Object.keys(S.rate).filter(x=>x!=='USD'&&x!=='MRK'));S.rate[c]*=1.4;log('💱 '+c+' %40 değer kaybetti!','r')}}}
 if(S.ecri&&S.ecri.k==='house'&&S.ecri.u>d)S.cst.proj.forEach(p=>{if(p.units>0&&R()<.7)p.units+=0});
 if(crisisOn('pandemic')&&R()<.05){const c=ri(0,N-1);if(c!==MARS&&c!==0){S.lock[c]=d+ri(7,20);log('😷 '+C(c).n+' karantinaya alındı! Şehre giriş-çıkış yasak.','r')}}
 if(mo>=5&&mo<8&&R()<.01&&!(S.drought&&S.drought.u>d)){const r=pick(['TR','EU','ME','AF','NA']);S.drought={r,u:d+60};S.cg[0]*=1.3;S.cg[1]*=1.2;log('🌵 '+REG[r][0]+' bölgesinde kuraklık! Tarım ürünleri pahalandı.','y')}
 if(mo>=7&&mo<10&&R()<.08){const r=pick(['NA','AS']);if(!(S.wx[r]&&S.wx[r].u>d)){S.wx[r]={k:'storm',u:d+ri(2,5)};if(R()<.3)log('🌀 '+REG[r][0]+' kasırga sezonu: fırtına!','y')}}
 if(d%360===0&&R()<.5){const ps=CITIES.filter(c=>c.port&&c.wp&&c.land!=='MARS');const c=pick(ps);S.flood[c.i]=d+ri(3,8);log('🌊 Deniz taşkını: '+c.n+' limanı geçici olarak kapandı.','r')}
 // belediye & cumhurbaşkanlığı seçimleri
 if(d>=S.mayorNext){if(S.mayorCand!=null){const i=S.mayorCand,sh=cl(15+cscore(i)*.4+S.rep*.15+S.fame*.1+rnd(-10,10)+(S.media.on?4:0),1,90);const win=sh>=45;log('🗳️ '+C(i).n+' belediye seçimi: oy oranın %'+sh.toFixed(1)+' — '+(win?'BELEDİYE BAŞKANI SEÇİLDİN!':'kaybettin.'),win?'a':'r');
   if(win){S.mayor=i;addTL('🏙️ '+C(i).n+' belediye başkanı oldun');sfx('ach')}else if(S.mayor===i)S.mayor=null}S.mayorCand=null;S.mayorNext=d+720}
 if(S.mayor!=null&&mon){const bud=popOf(S.mayor)*20e3;S.mayorBud=(S.mayorBud||0)+bud}
 if(d>=S.presNext){if(S.presCand){const sh=cl(10+S.fame*.35+S.rep*.15+(S.pol.min?8:0)+(S.mayor!=null?4:0)+Math.min(15,S.pol.camp)+rnd(-10,10),1,90);const win=sh>=50;log('🗳️ Cumhurbaşkanlığı seçimi: %'+sh.toFixed(1)+' — '+(win?'CUMHURBAŞKANI SEÇİLDİN!':'kaybettin.'),win?'a':'r');
   if(win){S.pres=1;S.taxAdj.TR=(S.taxAdj.TR||0)-.05;addTL('🎖️ Cumhurbaşkanı seçildin!');sfx('lvl');setTimeout(()=>openM('🎖️ ZAFER!',`<div class="big" style="font-size:22px">Cumhurbaşkanı seçildin!</div><div>Bir kamyonla başlayan yolculuğun zirveye ulaştı. Oyuna devam edebilirsin.</div>`),300)}}S.presCand=0;S.presNext=d+1800}
 // görev zinciri, mevsimlik görev, haftalık rapor, kültür, yapay zekâ müdürü
 while(S.chain<CHAIN.length&&CHAIN[S.chain][2]()){const c=CHAIN[S.chain];S.cash+=c[3];log('📜 Görev zinciri: "'+c[0]+'" tamamlandı! +'+fc(c[3]),'y');S.chain++;if(S.chain<CHAIN.length)toast('📜 Yeni görev: '+CHAIN[S.chain][0])}
 const h=holiday();if(h&&(!S.sq||S.sq.h!==h[2]+Math.floor(d/360))){S.sq={h:h[2]+Math.floor(d/360),n:h[2],b:S.tot.del,need:5+level(),rw:200e3*level(),cl:0}}
 if(d%7===0)weekly();
 aiManager();
 if(mon)S.quota={};}

// ====================== HAFTALIK RAPOR ======================
function weekly(){const p=S.wrLast||{rev:0,cost:0,del:0,biz:0};const w={d:S.day,rev:S.tot.rev-p.rev,cost:S.tot.cost-p.cost,del:S.tot.del-p.del,biz:(S.tot.biz||0)-p.biz,nw:netWorth(),cash:S.cash,veh:S.veh.length,hubs:Object.keys(S.hubs).length};
 S.wrLast={rev:S.tot.rev,cost:S.tot.cost,del:S.tot.del,biz:S.tot.biz||0};S.wr.push(w);if(S.wr.length>12)S.wr.shift();if(OPT.wrPop&&S.wr.length>1&&!SIMU)setTimeout(()=>go('weekly'),200)}

// ====================== YAPAY ZEKÂ MÜDÜRÜ ======================
function aiManager(){const a=S.aim;
 if(a.fleet){S.veh.forEach(v=>{const c=CATS[M[v.m].cat];if(v.st==='idle'&&v.cond<55&&S.cash>serviceCost(v)*3)service(v,true);if(!c.pax&&!c.city&&!v.line&&!v.ai){v.ai='profit';v.ret=1}});
  if(S.cash>netWorth()*.25&&S.cash>2e6&&S.day%10===0&&openCons().filter(c=>!eligible(c).length).length>5){const cats=CARGO_CATS.filter(k=>CATS[k].lvl<=level());const k=pick(cats),m=M.filter(x=>x.cat===k&&!x.tech&&!x.custom&&x.price<S.cash*.2).sort((x,y)=>y.tier-x.tier)[0];const hs=Object.keys(S.hubs).map(Number).filter(h=>m&&hubOk(m.cat,h));if(m&&hs.length){buy(m.id,pick(hs));log('🤖 YZ müdürü yeni araç aldı: '+m.name,'a')}}}
 if(a.biz)S.biz.forEach(b=>{if(b.sat<45&&b.p>.8)b.p=Math.round((b.p-.1)*100)/100;else if(b.sat>75&&b.p<1.35)b.p=Math.round((b.p+.05)*100)/100;const base=bizCost(b.k,b.c);if(b.q<3&&S.cash>base*3)upBiz(b.id,'q');else if(b.lvl<5&&S.cash>base*5)upBiz(b.id,'lvl')});
 if(a.fin){if(S.loan>0&&S.cash>S.loan*2){const x=S.loan;S.loan=0;S.cash-=x;log('🤖 YZ müdürü krediyi kapattı: '+fc(x),'a')}if(S.cash<0&&S.loan<credit()*.8){const x=Math.min(credit()-S.loan,-S.cash+500e3);S.loan+=x;S.cash+=x;log('🤖 YZ müdürü acil kredi çekti: '+fc(x),'y')}}
 if(a.staff){if(S.mood<45&&S.bonusD<S.day-30&&S.cash>crewDayTot()*30)giveBonus();if(S.strike&&S.cash>0){S.pay=Math.min(1.6,Math.round((S.pay+.08)*100)/100);S.strike=null;S.mood=cl(S.mood+10,0,100);log('🤖 YZ müdürü grevi +%8 zamla çözdü.','a')}
  const res=S.crew.filter(c=>!c.v).length;if(res<2&&S.cand.length&&S.cash>CFEE[S.cand[0].lvl]*10)hireCand(0)}}
if(typeof closeM==='undefined');

// ====================== VERGİ DENETİMİ MİNİ OYUNU ======================
function audit(){S.auditD=S.day;const rows=[];for(let i=0;i<6;i++){const a=ri(10,90)*1000,b=ri(5,60)*1000;rows.push({n:pick(['Navlun geliri','Yakıt gideri','Maaş ödemesi','Kira','Bakım','Gümrük','Danışmanlık','Sigorta']),a,b,t:a-b})}
 const bad=[];while(bad.length<2){const i=ri(0,5);if(!bad.includes(i))bad.push(i)}bad.forEach(i=>rows[i].t+=pick([-1,1])*ri(1,9)*1000);window._aud={bad:bad.sort().join()};
 openM('🧾 Vergi müfettişi geldi!',`<div class="mu">Defterde 2 satırda hata var (Gelir − Gider ≠ Net). Hatalı satırları bulup düzeltirsen ceza yok; bulamazsan ceza öde.</div><table class="t"><tr><th></th><th>KALEM</th><th>GELİR</th><th>GİDER</th><th>NET</th></tr>${rows.map((r,i)=>`<tr><td><input type="checkbox" class="audk" value="${i}" style="width:auto"></td><td>${r.n}</td><td>${fn(r.a)}</td><td>${fn(r.b)}</td><td>${fn(r.t)}</td></tr>`).join('')}</table><span class="btn" onclick="auditDone()">✅ Teslim et</span>`)}
function auditDone(){const sel=[...document.querySelectorAll('.audk:checked')].map(e=>e.value).sort().join();if(sel===window._aud.bad){toast('✅ Denetimden temiz çıktın!');S.tot.audit=(S.tot.audit||0)+1;S.rep=cl(S.rep+1,0,100)}else{const f=netWorth()*.02*fineMul();spend(f);log('🧾 Vergi denetimi cezası: '+fc(f),'r')}closeM();render()}

// ====================== KULÜP ======================
const mkPl=s=>({n:pick(PN1)+' '+pick(PN2),r:ri(Math.max(40,s-12),Math.min(95,s+10)),age:ri(18,33)});
function clubStr(){const c=S.club;return c.pl.slice().sort((a,b)=>b.r-a.r).slice(0,11).reduce((s,p)=>s+p.r,0)/11}
function buyClub(i){const cost=Math.round(30e6*ctyScale(i)*(.5+.5*incF(C(i).cc)));if(S.cash<cost)return toast('Yetersiz bakiye');capex(cost);
 S.club={c:i,n:C(i).n+' '+(S.name.split(' ')[0]||'Loji')+' SK',pl:Array.from({length:18},()=>mkPl(58)),tbl:[{n:'',pts:0,gf:0,ga:0,s:0}].concat(TEAMS.map(n=>({n,pts:0,gf:0,ga:0,s:ri(52,72)}))),wk:0,tro:0,mk:[],inv:cost};S.club.tbl[0].n=S.club.n;clubMarket();log('⚽ '+S.club.n+' kulübünü satın aldın!','a');addTL('⚽ Kulüp sahibi oldun: '+S.club.n);render()}
function clubMarket(){S.club.mk=Array.from({length:6},()=>{const p=mkPl(ri(60,88));p.v=Math.round(Math.pow(p.r-40,2.4)*900);return p})}
function poi(l){let k=0,p=Math.exp(-l),s=p;const u=R();while(u>s&&k<9){k++;p*=l/k;s+=p}return k}
function clubDaily(){const c=S.club;if(!c)return;const d=S.day;if(d%30===0){spend(c.pl.reduce((s,p)=>s+Math.pow(p.r,2)*2,0)*cpi());clubMarket()}
 if(d%7!==0)return;const str=clubStr(),T=c.tbl;T[0].s=str;const n=T.length,rd=c.wk%(n-1);
 for(let i=0;i<n/2;i++){const a=i===0?0:((rd+i-1)%(n-1))+1,b=((rd+n-2-i)%(n-1))+1;const A=T[a],B=T[b],ga=poi(1.3*Math.pow(A.s/B.s,2)),gb=poi(1.1*Math.pow(B.s/A.s,2));A.gf+=ga;A.ga+=gb;B.gf+=gb;B.ga+=ga;A.pts+=ga>gb?3:ga===gb?1:0;B.pts+=gb>ga?3:ga===gb?1:0;
  if(a===0||b===0){const me=a===0?[ga,gb,B.n]:[gb,ga,A.n];c.last=me;const tix=popOf(c.c)*30e3*(me[0]>me[1]?1.2:1)*cpi();earn(tix);S.rcat.club=(S.rcat.club||0)+tix}}
 c.wk++;if(c.wk>=(n-1)*2){const st=T.slice().sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga));const pos=st.indexOf(T[0])+1;
  if(pos===1){c.tro++;S.rep=cl(S.rep+5,0,100);S.fame=cl(S.fame+10,0,100);earn(20e6);log('🏆 '+c.n+' LİG ŞAMPİYONU OLDU! +20 M $','y');addTL('🏆 Lig şampiyonluğu: '+c.n);sfx('lvl')}else log('⚽ Sezon bitti: '+c.n+' '+pos+'. sırada.','y');
  earn(Math.max(0,(11-pos))*1.5e6);T.forEach(t=>{t.pts=0;t.gf=0;t.ga=0;if(t!==T[0])t.s=cl(t.s+rnd(-4,4),48,82)});c.wk=0;c.pl.forEach(p=>{p.age++;if(p.age<28)p.r=Math.min(95,p.r+ri(0,3));else if(p.age>31)p.r=Math.max(40,p.r-ri(1,4))})}}
function trBuy(i){const c=S.club,p=c.mk[i];if(S.cash<p.v)return toast('Yetersiz bakiye');capex(p.v);c.pl.push(p);c.mk.splice(i,1);log('⚽ Transfer: '+p.n+' ('+p.r+') kadroya katıldı.','a');render()}
function trSell(i){const c=S.club;if(c.pl.length<=14)return toast('Kadro en az 14 kişi olmalı');const p=c.pl[i];S.cash+=Math.round(Math.pow(p.r-40,2.4)*700);c.pl.splice(i,1);render()}

// ====================== HOLDING İŞLEMLERİ ======================
function interview(div){const cands=Array.from({length:3},()=>({n:pick(CEON)+' '+pick(LN),sk:ri(1,5),sal:0}));cands.forEach(c=>c.sal=Math.round(20e3*c.sk*c.sk*cpi()/1000)*1000);window._iv={div,cands,q:0,ans:cands.map(()=>[])};ivNext()}
const IVQ=[['Krizde ilk ne yaparsınız?',['Önce nakit akışını korurum.','Ekiple oturup plan yaparım.','Biraz bekler, durumu izlerim.','Kriz mi? Hiç yaşamadım.']],['Bir önceki şirketinizde en büyük başarınız?',['Kârı 3 yılda iki katına çıkardım.','Yeni bir pazara girdik.','Ekibi iyi yönettim.','Pek hatırlamıyorum.']],['Neden bu işi istiyorsunuz?',['Büyük bir vizyonun parçası olmak için.','Kariyerimde yükselmek istiyorum.','Maaş iyi.','Başka teklif yoktu.']]];
function ivNext(){const o=window._iv;if(o.q>=IVQ.length){openM('🤝 Mülakat sonucu — '+DIVS[o.div][0],`<div class="mu">Cevaplara göre en uygun adayı seç. Yetenek doğrudan görünmez!</div>`+o.cands.map((c,i)=>`<div class="li"><div class="f"><b>${c.n}</b><span>${o.ans[i].map(a=>'“'+a+'”').join(' ')}</span><span class="mu">Maaş ${fc(c.sal)}/ay</span></div><span class="btn sm" onclick="hireCEO(${i})">İşe al</span></div>`).join(''));return}
 const q=IVQ[o.q];o.cands.forEach((c,i)=>{const k=cl(4-c.sk+ri(-1,1),0,3);o.ans[i].push(q[1][k])});o.q++;
 openM('🎤 Mülakat ('+o.q+'/'+IVQ.length+') — '+DIVS[o.div][0],`<b>Soru: ${q[0]}</b>`+o.cands.map((c,i)=>`<div class="li"><div class="f"><b>${c.n}</b><span>“${o.ans[i][o.ans[i].length-1]}”</span></div></div>`).join('')+`<span class="btn" onclick="ivNext()">Sonraki soru ›</span>`)}
function hireCEO(i){const o=window._iv,c=o.cands[i];S.hold.ceo[o.div]={n:c.n,sk:c.sk,sal:c.sal,loy:60};S.hold.bonus[o.div]=S.hold.bonus[o.div]||.02;log('👔 '+DIVS[o.div][0]+' grubuna CEO atandı: '+c.n,'a');window._iv=null;closeM();render()}
function rivTalk(i){const r=RIVCEO[i];openM('🗣️ '+RIV[i][0]+' — '+r[0],`<div class="mu">"${pick(r[1])}"</div>
 <div class="li"><div class="f"><b>🤝 Pazarlık: Ateşkes</b><span>60 gün birbirinizin tekliflerini kapmayın. Maliyet: ${fc(S.rv[i].nw*.005)}</span></div><span class="btn sm" onclick="rivDo(${i},'truce')">Teklif et</span></div>
 <div class="li"><div class="f"><b>😠 Tehdit et</b><span>%50 geri adım atar (ateşkes), %50 sana karşı fiyat savaşı başlatır.</span></div><span class="btn sm r" onclick="rivDo(${i},'threat')">Tehdit et</span></div>
 <div class="li"><div class="f"><b>🌐 İttifak kur</b><span>90 gün iş paylaşımı: sana ek teklifler gelir, gelirinin %3'ü onlara gider. Maliyet ${fc(S.rv[i].nw*.01)}</span></div><span class="btn sm g" onclick="rivDo(${i},'ally')">Öner</span></div>`)}
function rivDo(i,k){const r=S.rv[i];if(k==='truce'){const c=r.nw*.005;if(S.cash<c)return;spend(c);if(R()<.7){S.truce[i]=S.day+60;log('🤝 '+RIV[i][0]+' ile ateşkes!','a')}else log('🤝 '+RIV[i][0]+' ateşkesi reddetti.','r')}
 if(k==='threat'){if(R()<.5){S.truce[i]=S.day+30;log('😠 '+RIV[i][0]+' geri adım attı.','a')}else{S.rpw[i]=S.day+45;log('😠 '+RIV[i][0]+' sana fiyat savaşı açtı! Ödemeler -%5.','r')}}
 if(k==='ally'){const c=r.nw*.01;if(S.cash<c)return;spend(c);S.ally[i]=S.day+90;log('🌐 '+RIV[i][0]+' ile ittifak kuruldu.','a')}closeM();render()}
