/* 달수의 하루, 줄인 판: 커피 세 잔, 월급과 승진, 전세로 사는 우리 집과 이웃, 펜션 엔딩만 남긴다. 달수는 건물주가 아니다 */
STEPS.splice(0,STEPS.length,'open','c0','l0','c1','l1','c2','end');
const OLDS={walk:'open',m1:'open',home:'end',night:'end',close:'end'};
RANK.splice(1,RANK.length,
 {n:'직원',w:1.05,s:0,q:[['커피 6잔 내기',()=>G.total>=6]],t:RANK[1].t},
 {n:'고참 직원',w:1.1,s:0,q:[['커피 20잔 내기',()=>G.total>=20]],t:RANK[2].t},
 {n:'바리스타',w:1.25,s:0,q:[['커피 45잔 내기',()=>G.total>=45],['오래 기억날 한 잔 12번',()=>G.best>=12]],t:RANK[3].t},
 {n:'매니저',w:1.45,s:0,q:[['커피 80잔 내기',()=>G.total>=80],['이웃 세 집과 인사하기',()=>lived()>=3]],t:RANK[4].t},
 {n:'점장',w:1.7,s:0,q:[['커피 130잔 내기',()=>G.total>=130],['이웃 다섯 집과 인사하기',()=>lived()>=5]],t:RANK[5].t});
/* 솜씨는 따로 키우지 않는다. 커피를 낸 만큼 손에 익는다 */
function skill(){const v=Math.min(100,Math.floor(5+G.total*.6));KS.forEach(k=>G.st[k]=Math.max(G.st[k],v))}
gain=()=>{tired=[];return{}};strip=()=>{$('strip').hidden=true};
/* 예전 저장을 새 판에 맞춘다. 동전은 살림돈으로 */
function tidy(){G.step=OLDS[G.step]||G.step;if(G.rank>=RANK.length)G.rank=RANK.length-1;if(!G.lt){G.lt=1;if(G.day)G.vp+=G.coin;G.coin=0;G.neu='';G.ask='';G.latte=G.st.hand>=20?1:0;G.bag={};G.crop={};G.wear={}}G.made??={};
 /* 건물을 돌보던 예전 저장: 만난 사람은 이웃으로 남기고, 비어 있던 방의 수리비는 돌려준다 */
 if(!G.hm){G.hm={...HM0};G.vr.forEach((r,i)=>{if(r&&!(r.t>=0)){G.vr[i]=null;G.vp+=3000}});if(G.vs[0]){G.vs[1]=G.vs[1]||G.vs[0];G.vs[0]=null}G.vin=0;save()}openLots()}
function openLots(){if(!G.vs[1]&&lived()>=2)G.vs[1]={k:'flower',got:G.day}}
/* 이웃과는 커피를 낸 만큼 얼굴이 익는다 */
const MEET=[0,3,8,15,25,40],meetLeft=()=>Math.max(0,(MEET[lived()]??0)-G.total),canMeet=()=>lived()<6&&!meetLeft();

/* ── 하루의 순서: 손님 셋, 그사이에는 우리 집 앞 ── */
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
nextStep=function(){skill();if(G.step[0]==='c'){const m=G.today.c[+G.step[1]].m;G.made[m]=(G.made[m]||0)+1;const g=G.best>(G.today.b1??G.today.b0??G.best),t=g?1800:1200;G.today.b1=G.best;G.vp+=t;G.today.tip=(G.today.tip||0)+t}const n=()=>go(STEPS[STEPS.indexOf(G.step)+1]);
 if(G.st.hand>=20&&!G.latte){G.latte=1;save();FX.up();cut('boss','smile');return result('라떼아트를 배웠다','사장님이 우유 주전자를 건넸다. "이제 그려도 되겠어요. 처음엔 다 구름이에요."',{},n)}n()};
function dayEnd(){const t=G.today,b=G.best-(t.b0??G.best),nx=RANK[G.rank+1];P(`<div class="day"><h2>${SEASON[sea()]} ${dos()}일, 끝</h2><p class="prose">${b>1?'잔 바닥이 보이도록 마셔 준 날이다.':b?'오래 기억날 한 잔이 있었다.':'커피 세 잔을 냈다. 내일은 조금 더 잘할 것 같다.'}</p><ul class="log slip"><li>오늘 낸 커피<span>3잔</span></li>${t.tip?`<li>손님이 준 팁<span>${won(t.tip)}</span></li>`:''}<li>${nx?'다음 자리':'지금 자리'}<span>${nx?nx.n:rank().n}${nx?` (${nx.q.filter(x=>x[1]()).length}/${nx.q.length})`:''}</span></li><li>월급날<span>${payIn().replace('월급 ','')}</span></li></ul>${btn('then','','잠들기')}</div>`);then=newDay}

/* 비품과 새 메뉴는 매상이 모이면 사장님이 알아서 들여놓는다 */
bossBuys=function(){const k=['grind','mach',...Object.keys(MENU).filter(m=>MENU[m].c)].filter(k=>WISH(k)&&!G.gear.includes(k)&&!G.menu.includes(k)).sort((a,b)=>WISH(a).c-WISH(b).c)[0];if(!k||G.money<WISH(k).c)return;G.money-=WISH(k).c;(GEAR[k]?G.gear:G.menu).push(k);G.neu=k};
gift=function(cb){const k=G.neu;G.neu='';save();FX.up();set({scene:'cut',cut:'boss',cm:'smile'});result(GEAR[k]?`새 비품, ${GEAR[k].n}`:`새 메뉴, ${MENU[k].n}`,GEAR[k]?'출근해 보니 상자가 와 있었다. 사장님이 안경을 올렸다. "매상이 좀 모였어요. 달수 씨 손이 편하라고요."':'메뉴판에 한 줄이 늘었다. 사장님이 분필을 털며 말했다. "첫 잔은 달수 씨가 만들어요."',{},cb,GEAR[k]?`<p class="small">${GEAR[k].d}</p>`:`<p class="small">${k==='ein'?'':'샷 + '}${MENU[k].f.map(f=>FILL[f][0]).join(' + ')}</p>`)};
/* 완성하면 바로 건넨다 */
hand=function(){give(0)};

/* ── 화면 틀 ── */
hud=function(){$('hud').innerHTML=(U.title||!G.day?'<b>달수의 하루</b><s></s>':U.scene==='villa'||U.scene==='unit'?`<s></s><b class="pil"><i class="vil"></i>살림돈 ${G.vp>=1e5?big(G.vp):won(G.vp)}</b>`:`<b>${SEASON[sea()]} ${dos()}일</b><s></s><b class="mny">카페 매상 ${won(G.money)}</b>`)+`<button data-a="snd" aria-label="소리 ${G.snd?'끄기':'켜기'}"><svg viewBox="0 0 40 40"><path d="M7 16h6l9-7v22l-9-7H7Z" fill="currentColor"/>${G.snd?'<path d="M27 14q5 6 0 12M31 10q9 10 0 20" stroke="currentColor" stroke-width="2.500" fill="none" stroke-linecap="round"/>':'<path d="M27 15l9 10M36 15l-9 10" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/>'}</svg></button>`};
side=function(on){if(on!==undefined)U.sideon=on;$('side').hidden=true;const q=$('plaque');q.hidden=!(U.scene==='villa'&&G.day&&!U.title);if(!q.hidden)q.innerHTML=`<b>${rank().n}</b> ${PD?'내 계좌 '+big(G.net??G.bank):'현금 '+big(G.bank)} · ${payIn()}`};

/* ── 우리 집 앞: 첫 화면이자 쉬는 곳 ── */
villa=function(){Z=null;say('');U.pv=null;U.cand=null;U.um='smile';$('p').className='low';const s=G.step;set({scene:'villa',time:s==='open'?'아침':s==='end'?'밤':s==='c2'?'저녁':'낮',mood:'smile'});if(!G.vin){vin();side();return}
 const n=s==='open'?3:s[0]==='l'?2-s[1]:s[0]==='c'?3-s[1]:0,c=s[0]==='c';
 P(`<div class="walk gate"><p class="ln2"><span>${SEASON[sea()]} ${dos()}일 · 아는 이웃 ${lived()}/6</span><b>남은 손님 ${n}명</b></p>${tip()?`<p class="small">${tip()}</p>`:''}${c?btn('step','','만들던 커피로 돌아가기'):btn('greet','','다음 손님 받기')}${btn('me','',canUp()?'승진할 수 있어요':'월급과 승진','sub')}</div>`);$('p').className='low';side()};
const tip=()=>{const i=G.vr.findIndex(storyOk),c=upc(G.hm);return i>=0?`${NO[i]}호를 눌러 보세요. ${G.vr[i].s?'할 이야기가 있대요':'문제가 생겼대요'}`:canMeet()?'윗집을 눌러 떡 들고 인사해요':c&&G.vp>=c?'우리 집을 눌러 꾸며요':''};
const homeN=()=>{const h=HOUSE[G.house]||HOUSE.l20;return G.house==='l20'?'20평대 전세':`${h.n} ${h.s}`};
unit=function(i){const me=i==='h';if(!me)i=+i;U.ui=i;U.pv=null;U.cand=null;U.um='smile';FX.tap();say('');$('p').className='low';const bk=btn('villa','','밖으로 나가기','sub');
 if(me){set({scene:'unit'});side();const c=upc(G.hm);P(`<h2>우리 집</h2><div class="walk"><p class="prose">${homeN()}. ${G.house==='l20'?'벽에 못은 못 박지만, 문패는 내가 달았다.':(HOUSE[G.house]||HOUSE.l20).d+'.'}</p><div class="act">${c?btn('upg','h',`집 꾸미기 ${won(c)}`,'main go'+(G.vp<c?' off':'')):''}${bk}</div>${c?G.vp<c?`<p class="small">살림돈이 ${won(c-G.vp)} 모자라요. 커피를 내면 손님이 팁을 줘요.</p>`:'':'<p class="small">더 놓을 데가 없다. 이만하면 좋다.</p>'}</div>`);$('p').className='low';return}
 const r=G.vr[i],no=NO[i]+'호';
 if(!r){set({scene:'villa'});side();const l=meetLeft();P(`<h2>${no}</h2><div class="walk"><p class="prose">${l?'불은 켜져 있는데 누가 사는지 모른다. 카페에서 얼굴이 조금 더 익으면 인사해 봐야겠다.':'떡을 한 접시 담았다. 초인종 앞에서 숨을 한 번 쉬었다.'}</p><div class="act">${l?'':btn('hello',i,'떡 들고 인사하기','main go')}${btn('villa','','돌아가기','sub')}</div>${l?`<p class="small">커피를 ${l}잔 더 내면 인사할 수 있어요.</p>`:''}</div>`);$('p').className='low';return}
 set({scene:'unit'});side();P(`${tcard(TEN[r.t],r)}${storyOk(r)?btn('tale',i,r.s?'이야기 듣기':'문제가 생겼대요','main go'):''}${bk}`);$('p').className='low'};
/* 떡 들고 인사: 그 집에 살던 사람을 알게 된다 */
function hello(i){i=+i;if(G.vr[i]||!canMeet())return;const n=TEN.findIndex((t,k)=>!G.vr.some(r=>r&&r.t===k)),t=TEN[n],b=!!G.vs[1];G.vr[i]={w:n%3+1,f:(n+1)%3+1,b:n*2%3+1,d:n%3+1,p:(n+2)%3+1,t:n,s:0,got:G.day,sd:G.day+1};openLots();save();FX.up();U.ui=i;U.um='laugh';set({scene:'unit'});side();result(`${NO[i]}호 ${t.n}`,t.hi,{},()=>unit(i),`<p class="small">${t.j}. 열 살 때 꿈은 ${t.d}.${!b&&G.vs[1]?' 돌아오는 길에 보니 1층에 꽃집이 문을 열었다.':''}</p>`)}
/* 집 꾸미기는 단추 하나: 벽지, 바닥, 침대, 가구, 소품이 한꺼번에 한 단계씩 좋아진다 */
const SK5=['w','f','b','d','p'],low5=r=>Math.min(...SK5.map(k=>r[k])),upc=r=>{if(!r)return 0;const l=low5(r);return l>2?0:SK5.filter(k=>r[k]===l).length*SC[l+1]};
function upg(){const r=G.hm,c=upc(r);if(!c)return;if(G.vp<c){FX.bad();return}const l=low5(r);G.vp-=c;SK5.forEach(k=>{if(r[k]===l)r[k]=l+1});save();FX.up();unit('h')}

/* ── 월급과 승진 ── */
me=function(){sheet(`${ladder()}<div class="slipbox"><p><span>내 월급</span><b>${big(netpay())}</b><em>${payIn()}</em></p>${bills().map(([n,v])=>`<p><span>${n}</span><b>-${big(v)}</b><em>한 달</em></p>`).join('')}<p><span>남는 돈</span><b>${big(spare())}</b><em>내 계좌로</em></p></div><p class="small">커피를 낼수록 솜씨가 늘어 월급이 조금씩 올라요. 지금 ${raise()}% 더 받아요. 여태 낸 커피는 ${G.total}잔.</p>`)};
penEnd=function(){set({scene:'room',time:'저녁',mood:'laugh'});const n=G.vr.filter(r=>r&&r.t>=0).map(r=>TEN[r.t].n+' 씨');result('숲속 펜션',`마당에 불을 피우자 골목이 통째로 왔다. ${n.length?n.slice(0,3).join(', ')+'까지. ':''}봉순 할머니는 고기부터 뒤집었고, 사장님은 커피를 내렸다. "오늘은 달수 씨가 손님이에요."<br><br>월급날마다 조금씩, 시드를 지키며 여기까지 왔다. 이런 어른이 될 줄은 몰랐다. 꽤 마음에 든다.`,{},step,`<p class="small">커피 ${G.total}잔, 아는 이웃 ${lived()}집, 내 자산 ${big(worth())}</p>`)};

/* ── 이전 ── */
prev0=function(){const s=G.step,sc=U.scene;if(U.title||!G.day||!G.today||PB('then')||PB('talea'))return null;
 if(sc==='unit')return villa;
 if(sc==='villa')return PB('villa')&&G.vin&&!$('p').querySelector('.por')?villa:PD?()=>PD.exit():title;
 if(s[0]==='c')return PB('give')?fillv:document.querySelector('.beans')?villa:()=>{halt();setup()};
 return null};
bellOk=function(){return $('sheet').hidden&&!U.title&&!!G.day&&!!G.vin&&!!TOC[G.step]&&(U.scene==='villa'||U.scene==='unit')&&!$('p').querySelector('[data-a=then],[data-a=talea]')};
Object.assign(A,{step:()=>step(),next:()=>nextStep(),villa:()=>villa(),unit:i=>unit(i),hello,me:()=>me(),upg,lot(){},roof(){}});
