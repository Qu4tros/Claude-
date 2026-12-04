'use strict';
HEAVY.add('friends');HEAVY.add('biz');HEAVY.add('pol');HEAVY.add('law');HEAVY.add('fairs');HEAVY.add('ctr');HEAVY.add('badges');['gal','holding','life','club','weekly','adv','compl','index','aim','enc','chain','games'].forEach(k=>HEAVY.add(k));
// ====================== BAŞLAT ======================
(function(){try{const o=localStorage.getItem('lojistik_save');if(o&&!localStorage.getItem(slotKey(1))){localStorage.setItem(slotKey(1),o);OPT.slot=1;saveOpt()}if(o)localStorage.removeItem('lojistik_save')}catch(e){}})();
if(OPT.anim===undefined)OPT.anim=1;
if(OPT.slot&&load(OPT.slot)){go('home');offline();loginReward();if(OPT.autofx)realFx(true)}else startScreen();
requestAnimationFrame(loop);
