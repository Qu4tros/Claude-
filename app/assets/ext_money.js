'use strict';
// ====================== ÜLKE KASALARI (çoklu para birimi) ======================
// S.usd: dolar kasası · S.fxw[kod]: ülke kasaları (yerel para) · S.cash: toplam likidite ($ karşılığı)
let ACUR=null,PEND=null,NOCREW=0,NORENT=0;
const FXF=.005;
function localUsd(){let t=0;for(const k in S.fxw){const v=S.fxw[k];if(v&&isFinite(v))t+=v/rate(k)}return t}
function defCash(o){Object.defineProperty(o,'cash',{configurable:true,enumerable:false,get(){return o.usd+localUsd()},set(v){moveCash(v-(o.usd+localUsd()))}})}
function moveCash(d){if(!d)return;const cur=ACUR&&ACUR!=='USD'&&CUR[ACUR]?ACUR:null;
 if(d>0){if(cur)S.fxw[cur]=(S.fxw[cur]||0)+d*rate(cur);else S.usd+=d;return}
 let need=-d;if(cur){S.fxw[cur]=S.fxw[cur]||0;const have=Math.max(0,(S.fxw[cur]||0)/rate(cur)),take=Math.min(have,need);S.fxw[cur]-=take*rate(cur);need-=take;if(need<=0)return;need*=1+FXF;S.tot.fxfee=(S.tot.fxfee||0)+need*FXF}
 if(S.usd>=need||!S.autoFx){S.usd-=need;return}
 need-=Math.max(0,S.usd);S.usd=Math.min(S.usd,0)+0;S.usd=0;
 const ks=Object.keys(S.fxw).filter(k=>S.fxw[k]>0).sort((a,b)=>S.fxw[b]/rate(b)-S.fxw[a]/rate(a));
 for(const k of ks){if(need<=0)break;const have=S.fxw[k]/rate(k),take=Math.min(have,need*(1+FXF));S.fxw[k]-=take*rate(k);need-=take/(1+FXF);S.tot.fxfee=(S.tot.fxfee||0)+take*FXF}
 if(need>0)S.usd-=need}
const _mig7=mig;mig=function(){_mig7();if(S.usd===undefined){const c=Object.getOwnPropertyDescriptor(S,'cash');S.usd=c&&'value' in c?c.value:0;delete S.cash}if(S.autoFx===undefined)S.autoFx=1;for(const k in S.fxw)if(!isFinite(S.fxw[k]))S.fxw[k]=0;defCash(S)};
const _ca7=checkAch;checkAch=function(){const p=ACUR;ACUR=null;try{_ca7()}finally{ACUR=p}};
// bağlam: settle → earn eşleşmesi
const _set7=settle;settle=function(g,a,b,o){const r=_set7(g,a,b,o);PEND={cur:curOf(b),amt:r.net};return r};
const _earn7=earn;earn=function(x){if(!ACUR&&PEND&&Math.abs(PEND.amt-x)<=Math.abs(PEND.amt)*.001+.01){const p=ACUR;ACUR=PEND.cur;PEND=null;try{_earn7(x)}finally{ACUR=p}}else _earn7(x)};
function withCur(name,fn){const f=window[name];window[name]=function(...a){const p=ACUR;ACUR=fn(...a);try{return f.apply(this,a)}finally{ACUR=p}}}
const ci=i=>curOf(+i),cc2=cc=>CTRY[cc]?CTRY[cc][2]:null,bizC=id=>{const b=S.biz.find(x=>x.id===id);return b?curOf(b.c):null},vehC=v=>curOf(v.city);
['buyHub','upBld','addMod','buildWh','upWh','buySlot','buyCrane','csr','mkFact','upFact','buyTerm','slotDlg'].forEach(n=>withCur(n,ci));
withCur('openBiz',(k,i)=>ci(i));withCur('tradeC',x=>ci(x));withCur('buyProp',c=>ci(c));withCur('startProj',(k,i)=>ci(i));withCur('buy',(m,h)=>ci(h));withCur('upBiz',bizC);withCur('sellBiz',bizC);
withCur('buyUsed',i=>S.used[i]?ci(S.used[i].city):null);withCur('service',v=>vehC(v));withCur('repairPart',id=>{const v=S.veh.find(x=>x.id===id);return v?vehC(v):null});
['gsmBuy','gsmTower','cargoBuy','cargoBr','buyEn','lobby','mkSub'].forEach(n=>withCur(n,cc2));withCur('taxed',i=>ci(i));
const _nl7=nextLeg;nextLeg=function(v){const L=v.legs[0]||(v.line?{a:v.city}:null);const p=ACUR;ACUR=L?ci(L.a):p;try{_nl7(v)}finally{ACUR=p}};
// ekip maaşları ve kiralar ülke kasasından
const _cdt=crewDayTot;crewDayTot=function(){return NOCREW?0:_cdt()};
const _rm7=rentMonth;rentMonth=function(){return NORENT?0:_rm7()};
const _d7=daily;daily=function(){const monthly=S.day+1>=S.month,byc={};S.veh.forEach(v=>{const c=vehC(v);byc[c]=(byc[c]||0)+vCrew(v)*(v.st==='move'?1:.5)});NOCREW=1;if(monthly)NORENT=1;
 try{_d7()}finally{NOCREW=0;NORENT=0}
 for(const c in byc){ACUR=c;spend(byc[c]);ACUR=null}
 if(monthly){let tot=0;for(const h in S.hubs){const c=ci(h),usd=(S.rentL[h]||C(+h).cost*.012*rate(c))/rate(c)*(1-.15*(S.off[C(+h).reg]||0));ACUR=c;spend(usd);ACUR=null;tot+=usd}if(tot)log('🏢 Şube kiraları ülke kasalarından ödendi: '+fc(tot))}
 if(S.sweep){for(const k in S.fxw)if(S.fxw[k]>0)fxToUsd(k)}};
function fxToUsd(k){const a=S.fxw[k]||0;if(a<=0)return;S.usd+=a/rate(k)*(1-FXF);S.tot.fxfee=(S.tot.fxfee||0)+a/rate(k)*FXF;S.fxw[k]=0}
function usdToFx(k,usd){usd=Math.min(usd,S.usd);if(usd<=0)return toast('Dolar kasası yetersiz');S.usd-=usd;S.fxw[k]=(S.fxw[k]||0)+usd*(1-FXF)*rate(k)}
fxBuy=function(code,usd,k){usdToFx(code,usd);ctryDlg(k)};fxSell=function(code,k){fxToUsd(code);sfx('cash');ctryDlg(k)};
// ====================== ARAYÜZ ======================
function kasaRows(n){return Object.keys(S.fxw).filter(k=>Math.abs(S.fxw[k])>.5).sort((a,b)=>Math.abs(S.fxw[b]/rate(b))-Math.abs(S.fxw[a]/rate(a))).slice(0,n||99)}
const flagOf=code=>{const e=Object.values(CTRY).find(c=>c[2]===code);return e?e[1]:'💱'};
function kasaDlg(){const ks=kasaRows();openM('🌍 Ülke kasaları',`<div class="st"><div>Toplam likidite<b>${fc(S.cash)}</b></div><div>💵 Dolar kasası<b class="${S.usd<0?'dn':''}">${fc(S.usd)}</b></div><div>Ülke kasaları ($)<b>${fc(localUsd())}</b></div><div>Çevirme masrafı (toplam)<b>${fc(S.tot.fxfee||0)}</b></div></div>
 <div class="mu">Her ülkedeki gelir o ülkenin parasıyla kendi kasasına girer; o ülkedeki giderler (yakıt, maaş, kira, şube, işletme) önce oradan ödenir. Yetmezse kalan kısım otomatik çevrilir (%${FXF*100} makas).</div>
 ${ks.map(k=>`<div class="li"><div class="f"><b>${flagOf(k)} ${fmtN(S.fxw[k])} ${k}</b><span>≈ ${fc(S.fxw[k]/rate(k))} · 1 $ = ${rate(k).toFixed(rate(k)<10?3:1)} ${k}</span></div><span class="btn sm s" onclick="fxToUsd('${k}');kasaDlg()">💵 Dolara çevir</span><span class="btn sm g" onclick="usdToFx('${k}',100e3);kasaDlg()">+100 B $</span></div>`).join('')||'<div class="mu">Henüz yerel parada kasa yok.</div>'}
 <div class="row" style="flex-wrap:wrap;margin-top:6px"><span class="btn s" onclick="Object.keys(S.fxw).forEach(fxToUsd);kasaDlg()">💵 Hepsini dolara çevir</span>
 <span class="btn sm ${S.autoFx?'g':'s'}" onclick="S.autoFx=S.autoFx?0:1;kasaDlg()">Dolar yetmezse ülke kasalarından otomatik çek: ${S.autoFx?'Açık':'Kapalı'}</span><span class="btn sm ${S.sweep?'g':'s'}" onclick="S.sweep=S.sweep?0:1;kasaDlg()">Her gün yerel fazlayı dolara çevir: ${S.sweep?'Açık':'Kapalı'}</span></div>`)}
const _home7=SCR.home;SCR.home=()=>{const ks=kasaRows(5);return _home7().replace('<canvas class="chart" id="chart"></canvas>',`<div class="row" style="flex-wrap:wrap;gap:4px;margin:4px 0" onclick="kasaDlg()"><span class="chip">💵 ${fc(S.usd)}</span>${ks.map(k=>`<span class="chip">${flagOf(k)} ${fmtN(S.fxw[k])} ${k}</span>`).join('')}<span class="chip">🌍 Kasalar ›</span></div><canvas class="chart" id="chart"></canvas>`)};
const _w7=SCR.world;SCR.world=()=>_w7().replace('<th>ŞUBE</th>','<th>KASA</th><th>ŞUBE</th>').replace(/<tr onclick="ctryDlg\('([A-Z]{2})'\)">(.*?)<td>(\d+\/\d+)<\/td>/g,(m,k,mid,sh)=>{const c=CTRY[k][2],v=S.fxw[c]||0;return `<tr onclick="ctryDlg('${k}')">${mid}<td>${v?fmtN(v)+' '+c:'—'}</td><td>${sh}</td>`})+`<div class="row" style="margin-top:6px"><span class="btn" onclick="kasaDlg()">🌍 Ülke kasalarını yönet</span></div>`;
const _fin7=SCR.fin;SCR.fin=()=>`<div class="row" style="margin-bottom:6px"><span class="btn" onclick="kasaDlg()">🌍 Ülke kasaları: ${fc(localUsd())} · 💵 ${fc(S.usd)}</span></div>`+_fin7();
const _top7=drawTop;drawTop=function(){_top7();const p=document.querySelector('#top .pill');if(p&&!p.onclick){p.onclick=kasaDlg;p.style.cursor='pointer'}};
