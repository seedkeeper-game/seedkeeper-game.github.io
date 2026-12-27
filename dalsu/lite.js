/* 달수의 하루, 줄인 판: 커피 세 잔, 월급과 승진, 빌라 세입자와 수리, 펜션 엔딩만 남긴다 */
STEPS.splice(0,STEPS.length,'open','c0','l0','c1','l1','c2','end');
const OLDS={walk:'open',m1:'open',home:'end',night:'end',close:'end'};
RANK.splice(1,RANK.length,
 {n:'직원',w:1.05,s:0,q:[['커피 6잔 내기',()=>G.total>=6]],t:RANK[1].t},
 {n:'고참 직원',w:1.1,s:0,q:[['커피 20잔 내기',()=>G.total>=20]],t:RANK[2].t},
 {n:'바리스타',w:1.25,s:0,q:[['커피 45잔 내기',()=>G.total>=45],['오래 기억날 한 잔 12번',()=>G.best>=12]],t:RANK[3].t},
 {n:'매니저',w:1.45,s:0,q:[['커피 80잔 내기',()=>G.total>=80],['세입자 세 집 들이기',()=>lived()>=3]],t:RANK[4].t},
 {n:'점장',w:1.7,s:0,q:[['커피 130잔 내기',()=>G.total>=130],['세입자 다섯 집 들이기',()=>lived()>=5]],t:RANK[5].t});
/* 솜씨는 따로 키우지 않는다. 커피를 낸 만큼 손에 익는다 */
function skill(){const v=Math.min(100,Math.floor(5+G.total*.6));KS.forEach(k=>G.st[k]=Math.max(G.st[k],v))}
gain=()=>{tired=[];return{}};strip=()=>{$('strip').hidden=true};
/* 예전 저장을 새 판에 맞춘다. 동전은 빌라 살림돈으로 */
function tidy(){G.step=OLDS[G.step]||G.step;if(G.rank>=RANK.length)G.rank=RANK.length-1;if(!G.lt){G.lt=1;if(G.day)G.vp+=G.coin;G.coin=0;G.neu='';G.ask='';G.latte=G.st.hand>=20?1:0;G.bag={};G.crop={};G.wear={}}G.made??={};openLots()}
function openLots(){[['wash',2],['flower',4]].forEach(([k,n],i)=>{if(!G.vs[i]&&lived()>=n)G.vs[i]={k:['wash','flower','bun','photo'].find(q=>q===k||0)&&!G.vs.some(s=>s?.k===k)?k:'bun',got:G.day}})}

/* ── 하루의 순서: 손님 셋, 그사이에는 빌라 ── */
step=function(){tidy();skill();const s=G.step;say('');Z=null;M=null;T=null;$('p').className='';U.mess=[];U.guest=null;U.mood='calm';U.gm='calm';U.title=false;U.box=false;
 if(s==='title')return title();if(!G.today)return newDay();
 if(s==='open')return open();
 if(s[0]==='l')return villa();
 if(s[0]==='c'){const i=+s[1];set({time:i<2?'낮':'저녁',scene:'bar',guest:G.today.c[i].w,enter:true,gm:'calm'});FX.bell();return order(i)}
 if(PAYDAY.includes(dos())&&!G.today.pay2)return payday();
 set({time:'밤',scene:'night'});dayEnd()};
night=()=>step();
newDay=function(){tidy();G.day++;bossBuys();if(G.day>1&&dos()===1)drift();G.today={pre:{...G.st},log:[],redo:false,c:plan(),chat:{},b0:G.best,m0:G.money};go('open')};
open=function(){if(G.neu)return gift(open);if(G.house==='pen'&&!G.pen){G.pen=1;save();return penEnd()}villa()};
nextStep=function(){skill();if(G.step[0]==='c'){const m=G.today.c[+G.step[1]].m;G.made[m]=(G.made[m]||0)+1}const n=()=>go(STEPS[STEPS.indexOf(G.step)+1]);
 if(G.st.hand>=20&&!G.latte){G.latte=1;save();FX.up();cut('boss','smile');return result('라떼아트를 배웠다','사장님이 우유 주전자를 건넸다. "이제 그려도 되겠어요. 처음엔 다 구름이에요."',{},n)}n()};
function dayEnd(){const t=G.today,b=G.best-(t.b0??G.best),nx=RANK[G.rank+1];P(`<div class="day"><h2>${SEASON[sea()]} ${dos()}일, 끝</h2><p class="prose">${b>1?'잔 바닥이 보이도록 마셔 준 날이다.':b?'오래 기억날 한 잔이 있었다.':'커피 세 잔을 냈다. 내일은 조금 더 잘할 것 같다.'}</p><ul class="log slip"><li>오늘 낸 커피<span>3잔</span></li><li>${nx?'다음 자리':'지금 자리'}<span>${nx?nx.n:rank().n}${nx?` (${nx.q.filter(x=>x[1]()).length}/${nx.q.length})`:''}</span></li><li>월급날<span>${payIn().replace('월급 ','')}</span></li></ul>${btn('then','','잠들기')}</div>`);then=newDay}

/* 비품과 새 메뉴는 매상이 모이면 사장님이 알아서 들여놓는다 */
bossBuys=function(){const k=['grind','mach',...Object.keys(MENU).filter(m=>MENU[m].c)].filter(k=>WISH(k)&&!G.gear.includes(k)&&!G.menu.includes(k)).sort((a,b)=>WISH(a).c-WISH(b).c)[0];if(!k||G.money<WISH(k).c)return;G.money-=WISH(k).c;(GEAR[k]?G.gear:G.menu).push(k);G.neu=k};
gift=function(cb){const k=G.neu;G.neu='';save();FX.up();set({scene:'cut',cut:'boss',cm:'smile'});result(GEAR[k]?`새 비품, ${GEAR[k].n}`:`새 메뉴, ${MENU[k].n}`,GEAR[k]?'출근해 보니 상자가 와 있었다. 사장님이 안경을 올렸다. "매상이 좀 모였어요. 달수 씨 손이 편하라고요."':'메뉴판에 한 줄이 늘었다. 사장님이 분필을 털며 말했다. "첫 잔은 달수 씨가 만들어요."',{},cb,GEAR[k]?`<p class="small">${GEAR[k].d}</p>`:`<p class="small">${k==='ein'?'':'샷 + '}${MENU[k].f.map(f=>FILL[f][0]).join(' + ')}</p>`)};
/* 완성하면 바로 건넨다 */
hand=function(){give(0)};

/* ── 화면 틀 ── */
hud=function(){$('hud').innerHTML=(U.title||!G.day?'<b>달수의 하루</b><s></s>':U.scene==='villa'||U.scene==='unit'?`<s></s><b class="pil"><i class="vil"></i>살림돈 ${G.vp>=1e5?big(G.vp):won(G.vp)}</b>`:`<b>${SEASON[sea()]} ${dos()}일</b><s></s><b class="mny">카페 매상 ${won(G.money)}</b>`)+`<button data-a="snd" aria-label="소리 ${G.snd?'끄기':'켜기'}"><svg viewBox="0 0 40 40"><path d="M7 16h6l9-7v22l-9-7H7Z" fill="currentColor"/>${G.snd?'<path d="M27 14q5 6 0 12M31 10q9 10 0 20" stroke="currentColor" stroke-width="2.500" fill="none" stroke-linecap="round"/>':'<path d="M27 15l9 10M36 15l-9 10" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/>'}</svg></button>`};
side=function(on){if(on!==undefined)U.sideon=on;$('side').hidden=true;const q=$('plaque');q.hidden=!(U.scene==='villa'&&G.day&&!U.title);if(!q.hidden)q.innerHTML=`<b>${rank().n}</b> ${PD?'내 계좌 '+big(G.net??G.bank):'현금 '+big(G.bank)} · ${payIn()}`};

/* ── 빌라: 첫 화면이자 쉬는 곳 ── */
villa=function(){Z=null;say('');U.pv=null;U.cand=null;U.um='smile';$('p').className='low';const s=G.step;set({scene:'villa',time:s==='open'?'아침':s==='end'?'밤':s==='c2'?'저녁':'낮',mood:'smile'});if(!G.vin){vin();side();return}
 const d=allDue(),n=s==='open'?3:s[0]==='l'?2-s[1]:s[0]==='c'?3-s[1]:0,c=s[0]==='c';
 P(`<div class="walk gate"><p class="ln2"><span>${SEASON[sea()]} ${dos()}일 · 세입자 ${lived()}/6</span><b>남은 손님 ${n}명</b></p>${tip()?`<p class="small">${tip()}</p>`:''}${d?btn('collect','',`방세 걷기 ${won(d*4)}`,'main go'):''}${c?btn('step','','만들던 커피로 돌아가기'):btn('greet','','다음 손님 받기')}${btn('me','',canUp()?'승진할 수 있어요':'월급과 승진','sub')}</div>`);$('p').className='low';side()};
const tip=()=>{const i=G.vr.findIndex(storyOk),e=G.vr.findIndex(r=>r&&r.t<0),f=G.vr.findIndex((r,i)=>!r&&!mineR(i));return i>=0?`${NO[i]}호를 눌러 보세요. ${G.vr[i].s?'할 이야기가 있대요':'문제가 생겼대요'}`:e>=0?`${NO[e]}호가 비어 있어요. 눌러서 세입자를 만나요`:f>=0&&G.vp>=FIX[Math.min(5,G.vr.filter(Boolean).length)]?`건물을 밀어서 빈방을 눌러 고쳐요${G.vr.some(Boolean)?'':'. 첫 방은 공짜예요'}`:''};
unit=function(i){i=+i;U.ui=i;U.pv=null;U.cand=null;U.um='smile';FX.tap();say('');$('p').className='low';set({scene:'unit'});side();const r=G.vr[i],no=NO[i]+'호',bk=btn('villa','','건물 보기','sub');
 if(mineR(i))return P(`<h2>${no}, 내 방</h2><div class="walk"><p class="prose">${HOUSE.one.d}. 집주인은 봉순 할머니, 나는 세입자. 그래도 문패는 내가 달았다.</p>${bk}</div>`);
 const no$=c=>G.vp<c?`<p class="small">살림돈이 ${won(c-G.vp)} 모자라요. 방세를 걷으면 모여요.</p>`:'';
 if(!r){const c=FIX[Math.min(5,G.vr.filter(Boolean).length)];return P(`<h2>${no}, 빈방</h2><div class="walk"><p class="prose">거미가 먼저 살고 있다. 쓸고, 바르고, 전구를 갈면 사람이 살 수 있다.</p><div class="act">${btn('fix',i,c?`고치기 ${won(c)}`:'고치기 (첫 방은 공짜)','main go'+(G.vp<c?' off':''))}${bk}</div>${no$(c)}</div>`)}
 const c=upc(r),up=c?btn('upg',i,`더 고치기 ${won(c)}`,'sub'):'';
 if(r.t<0)return P(`<h2>${no}</h2><div class="walk"><p class="prose">새 벽 냄새가 난다. 방이 편할수록 까다로운 세입자도 온다.</p><p class="vs"><span>편함 <b>${comf(r)}</b></span></p>${btn('meet',i,'세입자 만나기','main go')}<div class="act">${up}${bk}</div>${c?no$(c):''}</div>`);
 const t=TEN[r.t];P(`${tcard(t,r)}${storyOk(r)?btn('tale',i,r.s?'이야기 듣기':'문제가 생겼대요','main go'):''}<div class="act">${up}${bk}</div>${c&&G.vp<c?`<p class="small">더 고치면 방세가 올라요. ${won(c-G.vp)} 모자라요.</p>`:''}`);$('p').className='low'};
/* 수리는 단추 하나: 벽지, 바닥, 침대, 가구, 소품이 한꺼번에 한 단계씩 좋아진다 */
const SK5=['w','f','b','d','p'],low5=r=>Math.min(...SK5.map(k=>r[k])),upc=r=>{const l=low5(r);return l>2?0:SK5.filter(k=>r[k]===l).length*SC[l+1]};
function upg(i){i=+i;const r=G.vr[i],c=r&&upc(r);if(!c)return;if(G.vp<c){FX.bad();return}const l=low5(r);G.vp-=c;SK5.forEach(k=>{if(r[k]===l)r[k]=l+1});save();FX.up();unit(i)}
{const iv=invite;invite=function(i){iv(i);const b=G.vs.filter(Boolean).length;openLots();if(G.vs.filter(Boolean).length>b){save();document.querySelector('#p .prose')?.insertAdjacentHTML('afterend',`<p class="small">세입자가 늘자 1층에 ${SHOPS[G.vs.filter(Boolean).at(-1).k][0]}이 문을 열었어요.</p>`)}}}

/* ── 월급과 승진 ── */
me=function(){sheet(`${ladder()}<div class="slipbox"><p><span>내 월급</span><b>${big(netpay())}</b><em>${payIn()}</em></p>${bills().map(([n,v])=>`<p><span>${n}</span><b>-${big(v)}</b><em>한 달</em></p>`).join('')}<p><span>남는 돈</span><b>${big(spare())}</b><em>내 계좌로</em></p></div><p class="small">커피를 낼수록 솜씨가 늘어 월급이 조금씩 올라요. 지금 ${raise()}% 더 받아요. 여태 낸 커피는 ${G.total}잔.</p>`)};
penEnd=function(){set({scene:'room',time:'저녁',mood:'laugh'});const n=G.vr.filter(r=>r&&r.t>=0).map(r=>TEN[r.t].n+' 씨');result('숲속 펜션',`마당에 불을 피우자 골목이 통째로 왔다. ${n.length?n.slice(0,3).join(', ')+'까지. ':''}봉순 할머니는 고기부터 뒤집었고, 사장님은 커피를 내렸다. "오늘은 달수 씨가 손님이에요."<br><br>월급날마다 조금씩, 시드를 지키며 여기까지 왔다. 이런 어른이 될 줄은 몰랐다. 꽤 마음에 든다.`,{},step,`<p class="small">커피 ${G.total}잔, 세입자 ${lived()}집, 내 자산 ${big(worth())}</p>`)};

/* ── 이전 ── */
prev0=function(){const s=G.step,sc=U.scene;if(U.title||!G.day||!G.today||PB('then')||PB('talea'))return null;
 if(sc==='unit')return PB('cand')?()=>unit(U.ui):villa;
 if(sc==='villa')return PD?()=>PD.exit():title;
 if(s[0]==='c')return PB('give')?fillv:document.querySelector('.beans')?villa:()=>{halt();setup()};
 return null};
bellOk=function(){return $('sheet').hidden&&!U.title&&!!G.day&&!!G.vin&&!!TOC[G.step]&&(U.scene==='villa'||U.scene==='unit')&&!$('p').querySelector('[data-a=then],[data-a=talea]')};
Object.assign(A,{step:()=>step(),next:()=>nextStep(),villa:()=>villa(),unit:i=>unit(i),invite:i=>invite(i),me:()=>me(),upg,lot(){},roof(){}});
