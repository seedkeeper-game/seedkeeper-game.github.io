/* 한 장 더: 달수의 마흔 날 */
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),won=n=>n.toLocaleString('ko-KR')+'원',pick=a=>a[Math.random()*a.length|0],mix=a=>[...a].sort(()=>Math.random()-.5),rnd=(a,b)=>a+Math.random()*(b-a);
const KEY='hanjangdeo-v1',KS=Object.keys(STAT),SPEC=KS.map(k=>[k,STAT[k].n]);
const fresh=()=>({v:3,t:0,you:'',cafe:'한 장 더',day:0,step:'title',raw:{},st:{hand:5,sense:5,heart:5,word:5,firm:5},en:3,money:0,gear:[],menu:['ame','lat','van'],blend:'',snd:true,a:{},ep:{},pg:BOOK.map(()=>0),ul:[],diary:[],best:0,total:0,goals:[],end:'',coin:500,bag:{},toy:{},ate:{},cl:[],wear:{},helps:0,bank:320*1e4,seed:0,seedin:0,house:'one',dep:0,loan:0,paidn:0,px:1,months:0,homes:[],deals:[],fee:0,stop:2,trseed:0,rank:0,plot:[null,null,null,null,null,null],crop:{},reaped:0,cases:0,seenc:[],got:[],mailr:[],att:{n:0,d:''},pen:0,vp:10000,ask:'',neu:'',vr:[null,null,null,null,null,null],vs:[null,null],vin:0,vcol:0,tales:0,stamps:0,dream:-1,mine:'',kidd:2,kida:[],grd:3,grn:[],mom:0,last:0,thirty:0,ffd:0,today:null});
let G=fresh(),U={time:'저녁',season:0,scene:'front',title:true,mess:[]};
const ok=o=>o&&o.v===3&&o.st&&Array.isArray(o.pg);
const load=o=>{G={...fresh(),...JSON.parse(JSON.stringify(o))};if(!G.trseed)G.trseed=Math.random()*1e9|0;if(G.step==='m2')G.step='m1';if(G.step==='l2')G.step='home'};
try{const o=JSON.parse(localStorage.getItem(KEY));if(ok(o))load(o);else{const p=JSON.parse(localStorage.getItem('monggeul-cafe-v1'));if(p?.you)G.you=String(p.you)}}catch{}
let store=null,busy=false,again=false;
async function push(){if(!store)return;if(busy){again=true;return}busy=true;try{await store.set(JSON.parse(JSON.stringify(G)))}catch{}busy=false;if(again){again=false;push()}}
function save(){bankOut();G.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(G))}catch{}push()}
const epAll=g=>Object.values(g.ep).reduce((a,b)=>a+b,0),pgAll=g=>g.pg.reduce((a,b)=>a+b,0),bkAll=g=>g.pg.filter((n,i)=>n>=BOOK[i].ch.length).length;
const sea=()=>Math.floor((Math.max(1,G.day)-1)/10)%4,dos=()=>(Math.max(1,G.day)-1)%10+1,yd=()=>(G.day-1)%40+1;
const maxEn=()=>G.st.firm>=40?6:5,slump=()=>G.day>=21&&G.day<=27;

/* ── 소리 ── */
let ac=null,beat=0;
function tone(f,d=.25,v=.05,type='sine',at=0){if(!G.snd||!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.05)}
function wake(){try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}}
const FX={tap:()=>tone(330,.12,.035,'triangle'),page:()=>{tone(523,.4,.025,'triangle');tone(659,.5,.02,'triangle',.08)},good:()=>[392,494,587].forEach((f,i)=>tone(f,.8,.035,'triangle',i*.1)),bad:()=>tone(196,.4,.04),bell:()=>{tone(1319,.9,.02,'triangle');tone(1760,1,.015,'triangle',.1)},up:()=>[523,659,784,988].forEach((f,i)=>tone(f,1,.03,'triangle',i*.12))};
const CH=[[131,196,262,330],[123,196,247,294],[110,165,262,330],[131,175,220,349],[147,175,220,294],[98,196,247,349]],AR=[0,2,3,2,1,3,2,3],BOX=[659,0,784,0,740,0,587,0,494,0,587,0,659,0,0,0,523,0,659,0,587,0,494,0,440,0,494,0,392,0,0,0];
setInterval(()=>{if(!ac||document.hidden||!G.snd||(PD&&!PD.on()))return;if(U.box){const n=BOX[beat%32];if(n){tone(n*2,2.2,.018);tone(n*4,1.1,.004)}if(beat%8===0)tone([165,147,131,98][(beat>>3)%4],3.6,.018,'triangle')}else{const c=CH[(beat>>3)%6],b=beat%8;if(b===0)tone(c[0]/2*(c[0]<120?2:1),3.6,.026,'triangle');if(b%2===0||(beat>>3)%2)tone(c[AR[b]],1.9,b?.011:.016,'triangle');if(b===4&&(beat>>4)%2)tone(c[2]*2,2.6,.008)}beat++},430);
for(const e of['pointerdown','keydown'])document.addEventListener(e,wake,true);

/* ── 능력치 ── */
let unlocks=[];
/* 연습은 하루에 오르는 한도가 있고(3, 50부터 2, 75부터 1), 사건과 깊은 이야기는 한도 밖 */
let tired=[];
const cap=k=>G.st[k]>=75?1:G.st[k]>=50?2:3;
function gain(o,why,free){const r={},d=G.today?(G.today.up??={}):{};tired=[];for(const k in o){let n=o[k];if(!n)continue;G.raw[k]=(G.raw[k]||0)+n;if(!free){const left=cap(k)-(d[k]||0);if(left<=0){tired.push(STAT[k].n);continue}n=Math.min(n,left);d[k]=(d[k]||0)+n}const a=G.st[k],b=Math.min(100,a+n);if(b>a){G.st[k]=b;r[k]=b-a;STAT[k].u.forEach(([v,t])=>{if(a<v&&b>=v)unlocks.push([k,v,t])})}}
 if(why&&G.today)G.today.log.push({w:why,g:r});strip(r);return r}
const chips=r=>(Object.keys(r).length?`<p class="gains">${Object.entries(r).map(([k,n])=>`<b>${STAT[k].n} +${n}</b>`).join('')}</p>`:'')+(tired.length?`<p class="small c">${tired.join(', ')}, 오늘은 충분히 했다. 나머지는 내일 자란다.</p>`:'');
function strip(r={}){$('strip').hidden=true;$('strip').innerHTML=KS.map(k=>`<span class="${r[k]?'up':''}">${STAT[k].n}<b>${G.st[k]}</b><i><u style="width:${G.st[k]}%"></u></i></span>`).join('')}

/* ── 화면 틀 ── */
function hud(){$('hud').innerHTML=U.title?'<s></s>':G.day&&U.scene==='villa'&&!U.title?`<b class="pil"><i class="won"></i>${G.coin>=1e5?big(G.coin):won(G.coin)}</b><b class="pil">살림 ${G.vp>=1e5?big(G.vp):won(G.vp)}</b><s></s>`:G.day?`<b>${SEASON[sea()]} ${dos()}일</b><s></s><span class="en" role="img" aria-label="기운 ${G.en} / ${maxEn()}">기운${Array.from({length:maxEn()},(_,i)=>`<i class="${i<G.en?'on':''}"></i>`).join('')}</span><b class="mny">${['walk','home'].includes(G.step)?'동전 '+won(G.coin):'매상 '+won(G.money)}</b>`:`<b>어른이 된 달수</b><s></s>`;
 $('hud').innerHTML+=`<button data-a="snd" aria-label="소리 ${G.snd?'끄기':'켜기'}"><svg viewBox="0 0 40 40"><path d="M7 16h6l9-7v22l-9-7H7Z" fill="currentColor"/>${G.snd?'<path d="M27 14q5 6 0 12M31 10q9 10 0 20" stroke="currentColor" stroke-width="2.500" fill="none" stroke-linecap="round"/>':'<path d="M27 15l9 10M36 15l-9 10" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/>'}</svg></button>`}
function draw(){document.body.dataset.t=U.time;U.season=U.force??sea();$('art').innerHTML=SCENE[U.scene]();$('strip').hidden=true;U.enter=false;document.body.dataset.s=U.title?'title':U.scene==='villa'?'villa':'';const w=$('wd');if(w){if(!U.title){w.scrollLeft=U.vx??WW*.42-w.clientWidth/2;w.scrollTop=U.vy??Math.max(0,WH*.62-w.clientHeight/2);w.onscroll=()=>{U.vx=w.scrollLeft;U.vy=w.scrollTop}}}}
function set(o){Object.assign(U,o);hud();draw()}
function say(t){$('cap').innerHTML=t||'';$('cap').hidden=!t}
function P(h,nav){$('p').className='';$('p').innerHTML=h+(nav?navH():'');side(!!nav);$('p').scrollTop=0}
const btn=(a,k,t,c='main')=>`<button class="${c}" data-a="${a}" data-k="${k??''}">${t}</button>`;
const opt=(a,k,t,d,cost,dis)=>`<button class="opt" data-a="${a}" data-k="${k}" ${dis||cost>G.en?'disabled':''}><b>${t}</b><span>${d}</span>${cost?`<em>기운 ${cost}</em>`:cost===0?'<em class="free">쉬기</em>':''}</button>`;
let then=null;
/* 결과에 어울리는 표정 컷 */
const cut=(who,m)=>set({scene:'cut',cut:who,cm:m});
/* 결과 → 능력치가 열렸으면 먼저 보여 주고 → 다음 */
function result(t,x,r,cb,extra=''){then=cb;P(`<div class="mid"><h2>${t}</h2>${x?`<p class="prose">${x}</p>`:''}${chips(r)}${extra}${btn('then','','계속')}</div>`)}
function cont(){if(unlocks.length){const[k,v,t]=unlocks.shift();FX.up();const f=then;return P(`<div class="mid"><h2>${STAT[k].n} ${v}</h2><p class="prose">${t}</p>${k==='sense'&&v===60?`<label for="bl">섞은 원두의 이름 <input id="bl" maxlength="10" value="${esc(G.blend||'골목 아침')}"></label>`:''}${btn('then','','계속')}</div>`),then=f}
 const f=then;then=null;f?.()}

/* ── 대화 ── */
let T=null;
function talk(o){T={i:0,...o};line()}
function line(){const l=T.l[T.i],last=T.i===T.l.length-1;P(`<div class="talk">${T.n?`<b>${T.n}</b>`:T.t?`<b>${T.t}</b>`:''}<p class="prose">${l}</p>${last?`<div class="ch">${T.c.map((c,i)=>{const lock=c[3]&&G.st.heart<c[3];return `<button class="pickb" data-a="ans" data-k="${i}" ${lock?'disabled':''}>${lock?`마음이 ${c[3]}이 되면 떠오를 말`:c[0]}</button>`}).join('')}</div>`:btn('line','','다음','next')}</div>`)}
function ans(i){const c=T.c[i],t=T;T=null;FX.page();set({gm:'smile',mood:'smile'});const r=gain(c[2],t.why||t.t,t.big);result(t.n||t.t,c[1],r,()=>t.cb(+i))}

/* ── 하루의 순서 ── */
const STEPS=['open','walk','m1','c0','l0','c1','l1','c2','home','night','end'];
function go(s){G.step=s;save();step()}
function nextStep(){go(STEPS[STEPS.indexOf(G.step)+1])}
function plan(){const beans=Object.keys(BEAN).filter(b=>G.day>=(BEAN[b].from||0)),menu=[...G.menu,...(G.st.sense>=40?['dri']:[])],se=sea();
 return mix(Object.keys(WHO)).slice(0,3).map(w=>{const[fm,fb]=WHO[w].fav,m=menu.includes(fm)&&Math.random()<.45?fm:pick(menu),b=G.blend&&Math.random()<.25?'my':beans.includes(fb)&&Math.random()<.45?fb:pick(beans);
  return{w,m,b,ice:!MENU[m].hot&&m!=='ein'&&Math.random()<[.1,.35,.75,.3][se],say:pick(WHO[w].say),q:b==='my'?`원두는 그거요. ${G.blend}.`:pick(BEAN[b].q),tired:Math.random()<.4}})}
function newDay(){G.ffd=0;G.day++;growAll();bossBuys();if(G.day>1&&dos()===1&&!U.ff)drift();U.ff=false;if(!G.trseed)G.trseed=Math.random()*1e9|0;const pre={...G.st};G.today={pre,log:[],redo:false,c:plan(),chat:{}};go('open')}
function step(){const s=G.step;say('');dressMe();Z=null;M=null;T=null;$('p').className='';U.mess=[];U.guest=null;U.mood=slump()?'sweat':'calm';U.gm='calm';U.title=false;U.box=false;
 if(s==='title')return title();if(!G.today)return newDay();
 if(s==='open'){set({time:'아침',scene:'front'});return open()}
 if(s==='walk'||s==='home'){U.time=s==='walk'?'아침':'저녁';return streetStart()}
 if(s==='m1'){set({time:'아침',scene:'bar'});return morning()}
 if(s[0]==='c'&&s!=='close'){const i=+s[1];set({time:i<2?'낮':'저녁',scene:'bar',guest:G.today.c[i].w,enter:true,gm:G.today.c[i].tired?'tired':'calm'});FX.bell();return order(i)}
 if(s[0]==='l'){set({time:+s[1]<2?'낮':'저녁',scene:'bar'});return lull()}
 if(s==='night'){U.time='밤';if(PAYDAY.includes(dos())&&!G.today.pay2)return payday();if(grownNight())return;set({time:'밤',scene:'room'});return night()}
 if(s==='end'){set({time:'밤',scene:'night'});return dayEnd()}
 if(s==='close')return closing()}
function title(){set({time:'낮',scene:'villa',title:true});strip();const c=G.day>0;P(`<h2 class="logo">어른이 된 달수</h2>${btn('start','',c?'이어하기':'시작하기')}${c?btn('reset','','처음부터','text'):''}`)}
const WX=[['간밤에 눈이 왔다.','입김이 간판까지 올라간다.','길이 얼어서 다들 펭귄처럼 걷는다.'],['꽃잎이 문틈으로 들어왔다.','바람에서 먼지와 꽃 냄새가 반반.','겉옷을 들고 나온 사람이 많다.'],['아침부터 매미가 운다.','문을 열자마자 더운 공기가 먼저 들어왔다.','소나기 예보. 우산은 하나.'],['낙엽이 문 앞에 모여 있다.','하늘이 높고 커피가 잘 식는다.','긴소매를 꺼냈다. 작년 영수증이 나왔다.']];
function open(){if(G.neu)return gift(open);if(G.house==='pen'&&!G.pen){G.pen=1;save();return penEnd({})}const e=G.day<=40&&!G.today.ev&&EVENT[G.day];
 if(e){set({scene:'bar',guest:e.who||null,gm:'calm'});talk({t:e.t,l:e.l,c:e.c,big:1,cb:()=>{G.today.ev=1;save();U.guest=null;villa()}})}else villa()}

/* ── 아침 연습 ── */
function morning(){U.enb=G.en;U.enk=G.day+G.step;P(`<h2>문 열기 전, 무엇을 할까</h2><div class="opts">${opt('am','shot','샷 연습','손끝. 세 번 내려 본다',1)}${opt('am','cup','원두 맞히기','감각. 맛 설명을 듣고 고른다',1)}${opt('am','sort','책장 정리','문장, 단단함. 가나다순으로',1)}${opt('am','sweep','문 앞 쓸기','단단함, 마음. 깨끗해진다',1)}${opt('am','art','라떼아트',G.st.hand<20?'손끝이 20이 되면 배운다':'손끝, 마음. 손가락으로 그린다',1,G.st.hand<20)}</div>${btn('next','','가게 문 열기')}`,1)}
/* 기운이 남으면 연습을 더 할 수 있다 */
function again1(){save();set({time:'아침',scene:'bar',guest:null,mood:'calm'});morning()}
function am(k){FX.tap(); G.en--;hud();({shot:()=>drill(0,0),cup:()=>cupping(0,0),sort:sorting,sweep:sweeping,art:()=>latte(s=>{cut('me',s>1?'spark':s?'smile':'shock');const r=gain({hand:s+(s>1?0:0)||1,heart:s>1?1:0},'라떼아트를 연습했다');result(s>1?'모양이 나왔다':s?'얼추 비슷하다':'구름이 되었다',s>1?'사진을 찍을까 하다가 그냥 마셨다.':'무슨 모양인지는 나만 안다.',r,again1)})})[k]()}
function drill(i,sum){gauge({t:`연습 샷 ${i+1} / 3`,d:'초록 구간에서 멈춰요',cb:s=>{sum+=s;if(i<2)drill(i+1,sum);else{cut('me',sum>=5?'laugh':sum>1?'smile':'gloom');const n=sum>=5?2:1,r=gain({hand:n,firm:sum<=1?1:0},sum>=5?'연습 샷이 연달아 잘 나왔다':sum>1?'샷을 세 번 연습했다':'연습 샷을 전부 버렸다');result(sum>=5?'손이 기억하는 날':sum>1?'나쁘지 않은 연습':'전부 버렸다',sum>=5?'세 잔을 나란히 놓고 보니 색이 거의 같았다.':sum>1?'하나는 건졌다. 하나면 된다.':'개수대가 커피색이 됐다. 버리는 것도 순서가 있다.',r,again1)}}})}
function cupping(i,sum){const bs=Object.keys(BEAN).filter(b=>G.day>=(BEAN[b].from||0)),a=pick(bs),o=mix([a,...mix(bs.filter(b=>b!==a)).slice(0,2)]);U.quiz=[a,i,sum];P(`<div class="mid"><h2>세 잔 중 한 잔 (${i+1} / 3)</h2><p class="prose">한 모금 머금었다. ${BEAN[a].t}.</p><div class="ch">${o.map(b=>`<button class="pickb" data-a="quiz" data-k="${b}"><i class="bean" style="background:${BEAN[b].c}"></i>${BEAN[b].n}</button>`).join('')}</div></div>`)}
function quiz(b){const[a,i,sum]=U.quiz,y=a===b,n=sum+y;y?FX.good():FX.bad();const nx=()=>{if(i<2)cupping(i+1,n);else{cut('me',n===3?'spark':n?'smile':'gloom');const r=gain({sense:n===3?2:1,firm:n===0?1:0},n===3?'원두 세 잔을 모두 맞혔다':`원두 ${n}잔을 맞혔다`);result(n===3?'세 잔 모두 맞혔다':`${n}잔을 맞혔다`,n===3?'눈을 감으니까 더 잘 보였다.':'혀는 거짓말을 안 하는데, 기억이 가끔 한다.',r,again1)}};
 if(y)nx();else{then=nx;P(`<div class="mid"><h2>${BEAN[a].n}였다</h2><p class="prose">${BEAN[a].o}, ${BEAN[a].t}. 노트에 적어 두었다.</p>${btn('then','','다시 맛보기')}</div>`)}}
const TT=['가끔 쓰는 편지','고요한 부엌','나무의 무게','늦은 산책','다리 아래 집','달의 뒷마당','라디오와 비','마른 우물','모래의 지도','바깥은 여전히','사소한 약속','새벽 세탁소','아무도 없는 역','오래된 열쇠','자두 상점','창문 닦는 법','커튼 뒤 바다','토요일의 문','파도를 접다','하얀 연필'];
function sorting(){const s=mix(TT).slice(0,6);U.sort={left:s,done:[],miss:0};sortView()}
function sortView(){const q=U.sort;P(`<div class="mid"><h2>가나다순으로 꽂기</h2><p>앞에 올 책부터 누르세요 (${q.done.length} / 6)</p><div class="spines">${q.left.map(t=>`<button data-a="spine" data-k="${t}" style="background:${BC[TT.indexOf(t)%7]};color:${TT.indexOf(t)%7===4?'#2b2422':'#fff8e8'}">${t}</button>`).join('')}</div></div>`)}
function spine(t){const q=U.sort,f=[...q.left].sort((a,b)=>a.localeCompare(b,'ko'))[0];if(t!==f){q.miss++;FX.bad();document.querySelector(`[data-k="${t}"]`)?.animate?.([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:180});return}
 FX.tap();q.left=q.left.filter(x=>x!==t);q.done.push(t);if(q.left.length)return sortView();const g=q.miss<2;cut('me',g?'smile':'sweat');const r=gain({word:g?2:1,firm:1},'책장을 정리했다');result('책장이 제자리를 찾았다',`"${pick(q.done)}"의 뒤표지를 읽다가 물이 끓는 소리를 놓쳤다.`,r,again1)}
function sweeping(){const n=8;set({scene:'front',mess:Array.from({length:n},(_,i)=>[88+(i*37)%230+rnd(-8,8),262+(i%3)*12]),mood:'calm'});P(`<div class="mid"><h2>문 앞 쓸기</h2><p>${['눈더미','꽃잎','젖은 잎','낙엽'][sea()]}를 눌러 쓸어요</p>${btn('sweepkey','','빗자루질','sub')}</div>`)}
function sweep(i){if(!U.mess.length)return;U.mess.splice(+i,1);tone(260+Math.random()*60,.1,.03,'triangle');draw();if(!U.mess.length){const r=gain({firm:1,heart:1},'문 앞을 쓸다가 이웃과 인사했다');result('길이 났다',pick(['세탁소 문이 열리며 인사가 건너왔다. 고개만 숙였는데 충분했다.','유치원 가는 아이가 쓸어 놓은 데만 밟고 지나갔다.','다 쓸고 돌아서니 하나가 또 떨어졌다. 그건 두기로 했다.','배달 기사님이 "아이고, 고맙네" 하고 지나갔다.']),r,()=>{set({scene:'bar'});again1()})}}

/* ── 손으로 하는 것 ── */
let raf=0,Q=null;
const width=k=>{let w=7+G.st.hand*.09+(G.st.hand>=40?2:0);if(k==='grind'&&G.gear.includes('grind'))w+=4;if(k==='shot'&&G.gear.includes('mach'))w+=4;if(slump())w*=G.st.firm>=60?.85:.6;return w};
function gauge(o){Q={k:'shot',hold:false,ms:2300,v:0,c:rnd(52,82),on:!o.hold,...o};const w=width(Q.k);Q.z=[Q.c-w,Math.min(100,Q.c+w)];
 P(`<div class="mid"><h2>${Q.t}</h2><p>${Q.d}</p><div class="gauge"><u style="left:${Q.z[0]}%;width:${Q.z[1]-Q.z[0]}%"></u><i id="fill" style="background:${Q.col||'#5b3626'}"></i></div>${Q.hold?'<button class="main hold" id="hold" data-hold>누르고 있기</button>':btn('stop','','멈추기')}</div>`);if(Q.on)run()}
function run(){cancelAnimationFrame(raf);let t0=0;const q=Q,f=t=>{if(Q!==q||!q.on)return;t0||=t;q.v=Math.min(100,(t-t0)/q.ms*100);const e=$('fill');if(!e)return;e.style.width=q.v+'%';if(q.hold&&(t/70|0)!==q.tk){q.tk=t/70|0;tone(110+q.v,.05,.02,'sawtooth')}if(q.v>=100)return stop();raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
function stop(){if(!Q||!Q.on)return;cancelAnimationFrame(raf);const q=Q;Q=null;const d=q.v<q.z[0]?q.z[0]-q.v:q.v>q.z[1]?q.v-q.z[1]:0,s=d===0?2:d<11?1:0;s===2?FX.good():s?FX.tap():FX.bad();q.cb(s)}
const press=()=>{if(Q?.hold&&!Q.on){Q.on=true;run()}};
function latte(cb){const kind=G.st.hand>=60&&Math.random()<.5?1:0;P(`<div class="mid"><h2>${ART[kind][0]} 그리기</h2><p>점선을 손가락으로 따라가요</p><svg id="latte" viewBox="0 0 200 200" role="img" aria-label="라떼 표면"><circle cx="100" cy="100" r="96" fill="#f2eadb"/><circle cx="100" cy="100" r="86" fill="#9a643f"/><circle cx="100" cy="100" r="86" fill="none" stroke="#7d4c2f" stroke-width="5"/><path id="lg" d="${ART[kind][1]}" fill="none" stroke="#f6e7cf" stroke-opacity=".7" stroke-width="2.500" stroke-dasharray="3 6" stroke-linecap="round"/><circle cx="100" cy="${kind?158:150}" r="6" fill="#c4643a"/><polyline id="ln" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="act">${btn('artredo','','다시','sub')}${btn('artdone','','다 그렸다')}</div></div>`);
 const g=$('lg'),L=g.getTotalLength(),pts=Array.from({length:22},(_,i)=>{const p=g.getPointAtLength(L*i/21);return[p.x,p.y]});U.art={cb,pts,hit:new Set(),line:[],far:0};const s=$('latte'),at=e=>{const r=s.getBoundingClientRect();return[(e.clientX-r.left)/r.width*200,(e.clientY-r.top)/r.height*200]};let dn=false;
 const mv=e=>{if(!dn||!U.art)return;const p=at(e),a=U.art;a.line.push(p);let m=99;a.pts.forEach((q,i)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<13)a.hit.add(i);m=Math.min(m,d)});if(m>22)a.far++;$('ln').setAttribute('points',a.line.map(p=>p.map(n=>n.toFixed(1)).join()).join(' '))};
 s.addEventListener('pointerdown',e=>{dn=true;s.setPointerCapture(e.pointerId);mv(e)});s.addEventListener('pointermove',mv);for(const n of['pointerup','pointercancel'])s.addEventListener(n,()=>dn=false)}
function artdone(){const a=U.art;U.art=null;const h=a.hit.size/22,s=h>=.88&&a.far<a.line.length*.12?2:h>=.55?1:0;s?FX.good():FX.tap();a.cb(s)}

/* ── 커피 ── */
let C=null;
const milky=c=>c.fill.includes('milk'),nm=w=>`${w==='boss'?BOSS.n:WHO[w].n}`;
function order(i){const o=G.today.c[i],m=MENU[o.m];C={o,temp:'',bean:'',grind:null,shot:null,fill:[],art:null,s:'set'};
 say(`<b>${nm(o.w)}</b> ${o.say} <b>${m.hot||o.m==='ein'?'':o.ice?'아이스 ':'따뜻한 '}${m.n}</b> 주세요. ${o.q}`);setup()}
function setup(){const o=C.o,bs=Object.keys(BEAN).filter(b=>G.day>=(BEAN[b].from||0));P(`<div><div class="seg">${[['hot','따뜻한 잔'],['ice','얼음 잔']].map(([k,t])=>`<button data-a="temp" data-k="${k}" aria-pressed="${C.temp===k}">${t}</button>`).join('')}</div><div class="beans">${[...bs,...(G.blend?['my']:[])].map(b=>{const B=BEAN[b]||{n:esc(G.blend),t:'달수가 섞은 원두',c:'#7a4b2c'};return `<button data-a="bean" data-k="${b}" aria-pressed="${C.bean===b}"><i class="bean" style="background:${B.c}"></i><span><b>${B.n}${G.st.sense>=20&&b===o.b?' <em>어울려요</em>':''}</b>${B.t}</span></button>`}).join('')}</div></div>${`<button class="main" data-a="grind" ${C.temp&&C.bean?'':'disabled'}>원두 갈기</button>`}`)}
function grind(){gauge({t:'원두 갈기',d:'누르고 있다가 초록 구간에서 손을 떼요',k:'grind',hold:true,ms:2100,col:'#8a5b3d',cb:s=>{C.grind=s;shot()}})}
function shot(){gauge({t:C.o.m==='dri'?'물 내리기':'샷 내리기',d:'초록 구간에서 멈춰요',ms:C.o.m==='dri'?3000:2300,cb:s=>{C.shot=s;if(s<2&&G.st.firm>=20&&!G.today.redo)P(`<div class="mid"><h2>${s?'조금 빗나갔다':'물처럼 쏟아졌다'}</h2><p class="prose">하루에 한 번, 다시 내릴 수 있다.</p>${btn('redo','','버리고 다시 내리기')}${btn('fillv','','그대로 쓰기','sub')}</div>`);else fillv()}})}
function fillv(){P(`<div class="cof"><div class="cupbox">${cupArt(C)}</div><div class="fills">${(G.made?.[C.o.m]||0)<2&&C.o.m!=='ein'?`<p class="small rec">${MENU[C.o.m].n} = ${C.o.m==='dri'?'':'샷 + '}${MENU[C.o.m].f.map(f=>FILL[f][0]).join(' + ')}</p>`:''}${Object.entries(FILL).filter(([k])=>G.menu.some(m=>MENU[m].f.includes(k))).map(([k,f])=>`<button data-a="fill" data-k="${k}" ${C.fill.includes(k)?'disabled':''}><i class="bean" style="background:${f[1]}"></i>${f[0]}</button>`).join('')}</div></div><div class="act">${btn('empty','','비우기','sub')}<button class="main" data-a="finish" ${C.fill.length?'':'disabled'}>${G.st.hand>=20&&milky(C)&&C.temp==='hot'&&!C.fill.includes('cream')?'라떼아트 그리기':'완성'}</button></div>`)}
function finish(){if(G.st.hand>=20&&milky(C)&&C.temp==='hot'&&!C.fill.includes('cream'))latte(s=>{C.art=s;hand()});else hand()}
function hand(){P(`<div class="mid"><h2>잔을 어떻게 건넬까</h2><div class="ch">${mix([0,1]).map(i=>`<button class="pickb" data-a="give" data-k="${i}">${['오늘은 어땠어요, 하고 묻는다','조용히 놓고 한 걸음 물러난다'][i]}</button>`).join('')}${[...Object.entries(G.bag),...Object.entries(G.crop).map(([k,n])=>[CROP[k].n,n])].filter(e=>e[1]).slice(0,2).map(([k])=>`<button class="pickb" data-a="giftb" data-k="${k}" aria-pressed="false">${k} 하나를 곁들인다</button>`).join('')}</div></div>`)}
function give(k){const o=C.o,m=MENU[o.m],rf=[...C.fill].sort().join()===[...m.f].sort().join(),rt=o.m==='ein'||(C.temp==='ice')===!!o.ice,rb=C.bean===o.b,tact=false,make=C.grind+C.shot;
 let sc=(rf?2:0)+(rt?1:0)+(rb?1:0)+make/2+(C.art===2?1:0),max=6;const q=!rf?0:sc>=5.5&&rb&&rt?3:sc>=4?2:1;
 let pay=Math.round(m.p*(q?[0,.7,1,1][q]:.5)/100)*100,tip=q===3?500*(G.st.hand>=80?2:1)+(rb&&G.st.sense>=80?500:0)+(o.b==='my'?700:0):0;G.money+=pay+tip;G.total++;if(q===3)G.best++;
 const f=(q>1?1:0)+(tact?1:0)+(G.gear.includes('audio')?1:0)+(G.st.heart>=60?1:0);G.a[o.w]=(G.a[o.w]||0)+f;
 const g={hand:make>=3?1:0,sense:rb&&(G.st.sense<20||q===3&&Math.random()<.5)?1:0,heart:tact&&Math.random()<.6?1:0,firm:q<2?(G.st.firm>=80?2:1):0},n=nm(o.w);
 const why=q===3?`${n} 씨가 잔을 끝까지 비웠다`:q===2?`${n} 씨에게 괜찮은 한 잔을 냈다`:q===1?`${n} 씨의 커피가 조금 어긋났다`:`${n} 씨에게 다른 음료를 냈다`,r=gain(g,why);if(q===2)set({gm:'smile',mood:'smile'});else cut(q===0?'me':o.w,q===3?pick(['spark','laugh']):q===1?'sweat':'shock');q>1?FX.good():FX.bad();say('');
 const miss=[!rf&&`${m.n}에는 ${m.f.map(x=>FILL[x][0]).join('와 ')} 필요`,!rt&&'잔의 온도가 달랐어요',!rb&&`${o.b==='my'?G.blend:BEAN[o.b].n} 원두를 원했어요`,make<3&&rf&&'갈기나 내리기가 빗나갔어요'].filter(Boolean);
 result(['다른 음료가 나갔다','조금 어긋난 한 잔','괜찮은 한 잔','오래 기억날 한 잔'][q],q===3?pick(['잔이 바닥을 보일 때까지 말이 없었다. 좋은 침묵이었다.','"이거, 저번이랑 같은 원두예요?" 다르게 내렸을 뿐이었다.','다 마신 잔에 갈색 고리가 세 줄 남았다.']):q===2?pick(['고개를 한 번 끄덕이고 책을 폈다.','"따뜻하네요." 그 말을 잔 온도로만 듣지는 않기로 했다.']):q===1?'남기지는 않았다. 남기지 않으려고 애쓴 것 같았다.':'"이것도 괜찮아요." 그 말이 더 오래 남았다.',r,()=>{G.today.seat=[...(G.today.seat||[]),o.w];C=null;nextStep()},`<p class="small">${won(pay)}${tip?` + 팁 ${won(tip)}`:''}${tact?' · 건네는 방식이 마음에 든 눈치다':''}</p>${miss.length?`<p class="small">${miss.join(' · ')}</p>`:''}`)}

/* ── 틈 ── */
const EPN=[1,4,8,13],ready=w=>{const n=G.ep[w]||0;return n<4&&(G.a[w]||0)>=EPN[n]&&G.day>=[1,8,18,29][n]};
function lull(){U.enb=G.en;U.enk=G.day+G.step;const s=G.today.seat||[],r=s.filter(ready);P(`<h2>${'손님이 뜸한 틈'}</h2><div class="opts">${opt('lu','talk','말 걸기',r.length?`${nm(r[0])} 씨가 할 말이 있는 눈치다`:'마음. 앉아 있는 손님과',G.st.heart>=80?undefined:1)}${opt('lu','read','책 읽기',`문장. ${bkAll(G)<6?'읽던 데부터 이어서':'다시 펼친다'}`,G.st.word>=80?undefined:1)}${opt('lu','steam','우유 거품 연습','손끝. 온도를 손으로 익힌다',1)}${opt('lu','test','레시피 실험','감각. 식은 커피도 재료다',1)}${G.today.court||G.day<2?'':opt('lu','court','골목 재판','이웃 둘이 의논하러 왔다')}${opt('lu','view','창밖 보기',`기운을 ${G.gear.includes('chair')?3:2} 되찾는다`,0)}</div>`,1)}
function lu(k){FX.tap();if(k==='court')return court();const free=(k==='talk'&&G.st.heart>=80)||(k==='read'&&G.st.word>=80);
 if(k==='view'){const low=G.en<=1;G.en=Math.min(maxEn(),G.en+(G.gear.includes('chair')?3:2));set({scene:'view'});const r=gain(low?{firm:1}:{},low?'지친 걸 알아차리고 쉬었다':'창밖을 봤다');return result('창밖',pick(VIEW[sea()]),r,nextStep)}
 if(k==='read')return shelf(free);if(!free)G.en--;hud();
 if(k==='test'){cut('me','focus');const r=gain({sense:1,firm:Math.random()<.3?1:0},'식은 커피로 실험을 했다');return result('레시피 실험',pick(TASTE),r,nextStep)}
 if(k==='steam')return gauge({t:'우유 데우기',d:'누르고 있다가 초록 구간에서 손을 떼요',k:'shot',hold:true,col:'#d9c7a3',cb:s=>{cut('me',s>1?'spark':'sweat');const r=gain({hand:s>1?2:1},s>1?'우유 거품이 매끈했다':'우유 거품을 연습했다');result(s>1?'매끈한 거품':'거친 거품',s>1?'표면에 전등이 비쳤다. 흔들어도 안 깨졌다.':'비누 거품 같았다. 맛은 우유였다.',r,nextStep)}});
 const s=G.today.seat||[],w=s.find(ready)||pick(s);set({scene:'seat',guest:w,gm:'calm'});const p=WHO[w];
 if(ready(w)){const n=G.ep[w]||0,e=p.ep[n];return talk({n:p.n,l:e.l,c:e.c,why:`${p.n} 씨의 이야기를 들었다`,big:1,cb:()=>{G.ep[w]=n+1;G.a[w]=(G.a[w]||0)+1;nextStep()}})}
 const cs=mix([['그 얘기 더 해 주세요','말이 길어졌다. 식은 커피를 새로 내려 주었다.',{heart:1}],['저는 오늘 이런 일이 있었어요','먼저 꺼내기는 처음이었다. 상대가 의자를 조금 당겼다.',{heart:1,word:Math.random()<.4?1:0}],['(같이 창밖을 본다)','아무 말도 안 했는데 대화를 한 것 같았다.',{heart:1,firm:Math.random()<.4?1:0}]]).slice(0,2);
 talk({n:p.n,l:[pick(p.chat)],c:cs,why:`${p.n} 씨와 이야기했다`,cb:()=>{G.a[w]=(G.a[w]||0)+1;nextStep()}})}
/* ── 책 ── */
function shelf(free){U.free=free;P(`<h2>어떤 책을 펼칠까</h2><div class="opts">${BOOK.map((b,i)=>{const n=G.pg[i],m=b.ch.length;return `<button class="opt bk" data-a="read" data-k="${i}"><i style="background:${b.c}"></i><b>${b.t}</b><span>${b.g} · ${n>=m?'다 읽음, 다시 읽기':n?`${m}장 중 ${n}장까지`:b.d}</span></button>`}).join('')}</div>${btn('step','','책을 덮는다','text')}`)}
function read(i){i=+i;if(!U.more&&!U.free){if(G.en<1)return;G.en--}U.book=i;const b=BOOK[i],n=G.pg[i],re=n>=b.ch.length,c=re?Math.random()*b.ch.length|0:n;U.rd=[i,c,re];FX.page();set({scene:'read'});const ch=b.ch[c];
 P(`<article><h2>${b.t}</h2><p class="small">${c+1}장</p><p class="body">${ch[0]}</p><p class="small">마음이 멈춘 문장에 밑줄을 그어요</p><div class="ch">${[1,2].map(k=>`<button class="pickb line" data-a="under" data-k="${k}">${ch[k][0]}</button>`).join('')}</div></article>`)}
function under(k){const[i,c,re]=U.rd,b=BOOK[i],u=b.ch[c][k],fin=!re&&c===b.ch.length-1;if(!re)G.pg[i]=c+1;G.ul=G.ul.filter(x=>!(x[0]===i&&x[1]===c));G.ul.push([i,c,+k]);
 const g={word:re?1:1+(b.s==='word'?1:0)};if(!re&&b.s!=='word')g[b.s]=1;if(G.gear.includes('lamp')&&Math.random()<.5)g.word++;if(fin)g[b.s]=(g[b.s]||0)+2;const r=gain(g,fin?`"${b.t}"의 마지막 장을 덮었다`:`"${b.t}"에 밑줄을 그었다`);FX.page();
 const more=G.st.word>=20&&!U.more&&(re||!fin);then=()=>{U.more=false;nextStep()};
 P(`<div class="memo"><p class="small">${G.you?esc(G.you)+'에게':'당신에게'}</p><p class="under">${u[0]}</p><p class="hand">${u[1]}</p><p class="small r">달수</p></div>${chips(r)}${fin?'<p class="small c">책 한 권을 끝까지 읽었다</p>':''}<div class="act">${more?btn('more',i,'한 장 더','sub'):''}${btn('then','','책을 덮는다')}</div>`)}

/* ── 밤 ── */
function night(){P(`<h2>자기 전에</h2><div class="opts">${opt('ni','diary','일기 쓰기','문장, 단단함. 오늘의 한 줄을 고른다')}${opt('ni','recipe','맛 노트 정리','감각. 오늘 마신 것들을 적는다')}${opt('ni','call','전화 걸기','마음. 오래 미룬 안부')}${opt('ni','sleep','일찍 자기','내일 기운이 가득 찬다',0)}</div>`,1)}
function ni(k){FX.tap();set({scene:'night'});if(k==='diary'){const l=G.today.log,o=mix(l).slice(0,3);return P(`<div class="mid"><h2>오늘 제일 오래 남은 일</h2><div class="ch">${o.map(x=>`<button class="pickb" data-a="write" data-k="${l.indexOf(x)}">${x.w}</button>`).join('')||btn('write',-1,'아무 일도 없던 날','pickb')}</div></div>`)}
 if(k==='sleep'){G.today.early=true;return result('불을 껐다','생각이 따라 들어왔지만 이불이 더 무거웠다.',{},nextStep)}
 const r=k==='call'?gain({heart:1,firm:Math.random()<.3?1:0},'미뤄 둔 전화를 걸었다'):gain({sense:1},'맛 노트를 정리했다');result(k==='call'?'전화':'맛 노트',k==='call'?pick(CALL):pick(TASTE),r,nextStep)}
const TAIL=['그걸로 하루가 됐다.','내일도 거기서부터.','적고 나니 조금 작아졌다. 좋은 뜻으로.','별일 아닌데 적는다. 별일 아니어서 적는다.','어제의 나는 몰랐을 일.','여기까지 쓰고 손을 봤다. 커피 냄새가 난다.'];
function write(i){const x=G.today.log[i],t=`${x?x.w:'아무 일도 없었다'}. ${TAIL[G.day%TAIL.length]}`;G.diary.push([G.day,t]);const r=gain({word:1+(G.st.word>=60?1:0),firm:1},'');FX.page();then=nextStep;P(`<div class="memo"><p class="small">${SEASON[sea()]} ${dos()}일</p><p class="hand">${t}</p></div>${chips(r)}${btn('then','','노트를 덮는다')}`)}
function dayEnd(){if(G.gear.includes('plant')&&!G.today.pl&&Math.random()<.35)gain({firm:1},'고무나무에 새잎이 났다');G.today.pl=true;save();strip();const p=G.today.pre,m=KS.map(k=>[k,G.st[k]-p[k]]).filter(x=>x[1]>0);then=()=>{if(G.day%10===0&&G.day<=40)go('close');else sleep()};
 P(`<div class="day"><h2>${SEASON[sea()]} ${dos()}일의 달수</h2>${post(tall(KS.reduce((a,k)=>a+p[k],0)),tall(sumst()))}${dayStamp()}<p class="gains">${m.map(([k,n])=>`<b>${STAT[k].n} +${n}</b>`).join('')||'<span>오늘은 그대로인 날. 그런 날도 하루다.</span>'}</p><ul class="log">${G.today.log.filter(l=>Object.keys(l.g).length).slice(-3).map(l=>`<li>${l.w}<span>${Object.entries(l.g).map(([k,n])=>STAT[k].n+' +'+n).join(', ')}</span></li>`).join('')}</ul>${btn('then','',G.day%10===0&&G.day<=40?`${SEASON[sea()]}의 마지막 밤`:'잠들기')}</div>`,1)}
function sleep(){G.en=Math.min(maxEn(),G.today.early?9:3);newDay()}
function closing(){const s=sea(),d=GOAL[s].map(([t,f])=>[t,f(G)]),n=d.filter(x=>x[1]).length;if(!G.today.paid){G.today.paid=true;G.coin+=n*3000;G.goals.push(n);save()}
 set({time:s===3?'저녁':'밤',scene:'seat',guest:'boss',gm:'smile'});const L=LETTER[s];
 then=()=>{then=()=>s===3?ending():sleep();set({scene:'night',mood:'smile'});P(`<div class="memo big"><p class="small">${G.you?esc(G.you)+'에게':'당신에게'}, ${SEASON[s]}이 끝난 밤에</p><p class="hand">${L[0]}</p>${G.st.word>=[12,20,30,40][s]?`<p class="hand">${L[1]}</p>`:'<p class="small">(쓰다 만 자국이 있다. 문장이 더 자라면 편지도 길어진다.)</p>'}<p class="small r">달수</p></div>${btn('then','',s===3?'일 년 뒤':`${SEASON[s+1]}으로`)}`)};
 P(`<div class="mid"><h2>${SEASON[s]}의 끝, 사장님과 한 잔</h2><p class="prose">${CLOSE[s][0]}<br>${CLOSE[s][1][n>=2?1:0]}</p><ul class="goal">${d.map(([t,y])=>`<li class="${y?'ok':''}">${t}<span>${y?'해냈다':'다음에'}</span></li>`).join('')}</ul>${n?`<p class="small">봉투에 ${won(n*3000)}이 들어 있었다</p>`:''}${btn('then','','남은 커피를 마신다')}</div>`)}
function ending(){const k=KS.reduce((a,b)=>(G.st[b]-G.st[a]||(G.raw[b]||0)-(G.raw[a]||0))>0?b:a);G.end=k;save();U.force=0;set({time:'저녁',scene:'front',title:true});FX.up();then=()=>{if(G.dream>=0&&!G.last)return kidLast(()=>{U.force=null;sleep()});U.force=null;sleep()};P(`<div class="day"><p class="small c">가장 많이 자란 것, ${STAT[k].n}</p><h2>${ENDING[k][0]}</h2><p class="prose">${ENDING[k][1]}</p>${radar(G.st)}<p class="small c">커피 ${G.total}잔, 도운 이웃 ${G.helps}명, 밑줄 ${G.ul.length}개, 일기 ${G.diary.length}편, 들은 이야기 ${epAll(G)}편</p><p class="small c">${age()}살의 집: ${HOUSE[G.house].n} ${HOUSE[G.house].s}, 전 재산 ${big(worth())}</p>${btn('then','','내일도 출근하기')}</div>`)}

/* ── 시트 ── */
let back=null;
function sheet(h){const s=$('sheet');if(s.hidden)back=document.activeElement;s.hidden=false;s.firstElementChild.innerHTML=h+btn('shut','','닫기');s.firstElementChild.scrollTop=0;s.querySelector('button')?.focus({preventScroll:true})}
function shut(){$('sheet').hidden=true;if(back?.isConnected)back.focus()}
function me(){sheet(`${ladder()}<h2>달수, ${age()}살</h2><p>월급 ${big(wage())}${raise()?` · 솜씨 덕에 ${raise()}% 올랐어요`:' · 내년 최저임금이에요'}</p><ul class="goal"><li><b>${SEASON[sea()]}에 해 볼 일</b><span>열흘 안에 못 해도 괜찮아요</span></li>${GOAL[sea()].map(([t,f])=>`<li class="${f(G)?'ok':''}">${t}<span>${f(G)?'해냈다':'아직'}</span></li>`).join('')}</ul>${radar(G.st)}${KS.map(k=>`<div class="stat"><b>${STAT[k].n} ${G.st[k]}</b><span>${STAT[k].d}</span><i><u style="width:${G.st[k]}%"></u></i><ul>${STAT[k].u.map(([v,t])=>`<li class="${G.st[k]>=v?'ok':''}">${v} · ${t}</li>`).join('')}</ul></div>`).join('')}`)}
const tabs=on=>`<div class="seg">${[['people','사람'],['lines','밑줄'],['diaries','일기']].map(([k,t])=>`<button data-a="book" data-k="${k}" aria-pressed="${k===on}">${t}</button>`).join('')}</div>`;
function book(k){k=k||'people';sheet(btn('kidbook','','열 살의 그림일기 펴 보기','main')+tabs(k)+(k==='people'?Object.entries(WHO).map(([w,p])=>{const n=G.ep[w]||0,met=G.a[w]!=null;return `<div class="row">${met?face(p.look,n>2?'smile':'calm'):'<svg class="face" viewBox="0 0 64 76"><rect width="64" height="76" fill="#d9ddcc"/></svg>'}<div><b>${met?p.n:'아직 모르는 손님'}</b><p>${met?`${p.k}. 자주 찾는 건 ${n?MENU[p.fav[0]].n+', '+BEAN[p.fav[1]].n:'아직 모른다'}`:'곧 문을 열고 들어올 것이다'}</p><p class="pips">${[0,1,2,3].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')} 들은 이야기 ${n} / 4</p></div></div>`}).join(''):k==='lines'?([...G.ul].reverse().map(([i,c,l])=>`<div class="memo"><p class="small">${BOOK[i].t} ${c+1}장</p><p class="under">${BOOK[i].ch[c][l][0]}</p><p class="hand">${BOOK[i].ch[c][l][1]}</p></div>`).join('')||'<p>책을 읽다가 그은 밑줄이 여기에 모여요.</p>'):([...G.diary].reverse().map(([d,t])=>`<div class="memo"><p class="small">${SEASON[Math.floor((d-1)/10)%4]} ${(d-1)%10+1}일</p><p class="hand">${t}</p></div>`).join('')||'<p>밤에 일기를 쓰면 여기에 남아요.</p>')))}
const boss=()=>G.rank>=7,WISH=k=>GEAR[k]||MENU[k],ro=n=>{const c=(n.charCodeAt(n.length-1)-44032)%28;return n+(c?'을':'를')};
function shop(){const own=k=>G.gear.includes(k)||G.menu.includes(k),b=boss(),a=G.ask,row=(k,n,d,c)=>`<div class="row n"><div><b>${n}</b><p>${d}${b?'':` · ${won(c)}`}</p></div>${own(k)?'<em>있음</em>':b?`<button class="main" data-a="${GEAR[k]?'gear':'menu'}" data-k="${k}" ${G.money<c?'disabled':''}>${won(c)}</button>`:a===k?'<em class="wait">건의함</em>':`<button class="sub" data-a="wish" data-k="${k}">건의하기</button>`}</div>`;
 sheet(`<h2>${b?'내 카페':'우리 카페'}</h2>${b?`<p>가게 매상 <b>${won(G.money)}</b></p>`:`<div class="slipbox"><p><span>내 월급</span><b>${big(netpay())}</b><em>${payIn()}</em></p><p><span>가게 매상</span><b>${won(G.money)}</b><em>사장님 금고</em></p></div><p class="small">나는 직원. 필요한 건 건의함에 넣으면 사장님이 매상으로 사 준다. 한 번에 하나씩.</p>${a?`<div class="askbox"><b>${WISH(a).n}</b><i><u style="width:${Math.min(100,G.money/WISH(a).c*100)}%"></u></i><p>${G.money>=WISH(a).c?'사장님이 내일 아침에 들여놓으신대요':`매상이 ${won(WISH(a).c-G.money)} 더 모이면 사 주신대요`}</p></div>`:''}`}<h2>비품</h2>${Object.entries(GEAR).map(([k,g])=>row(k,g.n,g.d,g.c)).join('')}<h2>새 메뉴</h2>${Object.entries(MENU).filter(e=>e[1].c).map(([k,m])=>row(k,m.n,m.f.map(f=>FILL[f][0]).join(' + '),m.c)).join('')}`)}
function wish(k){if(!WISH(k)||G.gear.includes(k)||G.menu.includes(k))return;const y=$('sheet').firstElementChild.scrollTop;G.ask=k;FX.page();save();shop();$('sheet').firstElementChild.scrollTop=y?0:0}
/* 아침에 사장님이 건의함을 열어 본다 */
function bossBuys(){const k=G.ask;if(!k||boss()||!WISH(k)||G.money<WISH(k).c)return;G.money-=WISH(k).c;(GEAR[k]?G.gear:G.menu).push(k);G.ask='';G.neu=k}
function gift(cb){const k=G.neu;G.neu='';save();FX.up();set({scene:'cut',cut:'boss',cm:'smile'});result(`${WISH(k).n}, 들어온 날`,GEAR[k]?`출근해 보니 상자가 와 있었다. 사장님이 안경을 올렸다. "건의함에 하나밖에 없길래요. 글씨가 간절하던데." 내 돈은 한 푼도 안 들었는데, 내 것처럼 닦았다.`:`메뉴판에 한 줄이 늘었다. 사장님이 분필을 털며 말했다. "달수 씨가 건의했으니까 첫 잔은 달수 씨가 만들어요."`,{},cb)}
/* 첫 해가 끝난 뒤: 한 계절을 월급만 모으며 보낸다 */
function ffwd(){const a=worth(),q=G.px,b=[];PAYDAY.filter(d=>d>=dos()).forEach(()=>b.push(month()));G.day=Math.ceil(G.day/10)*10;G.today=null;G.step='open';G.ffd=1;drift();U.ff=true;save();const t=b.reduce((x,y)=>x+y,0);set({scene:'room',time:'저녁'});then=newDay;P(`<div class="mid"><h2>${SEASON[sea()]}이 지나갔다</h2><p class="prose">문을 열고, 커피를 내리고, 닫았다. ${age()}살.</p><ul class="log slip"><li>모은 돈<span>${big(t)}</span></li><li>그사이 20평대 아파트 값<span class="${G.px>=q?'dn':'up'}">${G.px>=q?'+':''}${big(HOUSE.b20.p*(G.px-q))}</span></li><li class="sum">통장<span>${big(G.bank)}</span></li></ul>${btn('then','','다음 계절로')}</div>`)}
const buy=(l,k,c)=>{if(l.includes(k)||G.money<c)return;G.money-=c;l.push(k);FX.good();save();hud();draw();shop()};

/* ── 조작 ── */
const A={ffwd,start(){const a=$('nm'),b=$('cafe');if(a)G.you=a.value.trim();if(b)G.cafe=b.value.trim()||'한 장 더';if(G.day)step2();else newDay()},
 reset(){sheet(`<h2>처음부터 시작할까요?</h2><p>자란 능력치와 밑줄, 일기가 모두 사라져요.</p>${btn('wipe','','처음부터 시작')}`)},wipe(){const o=G;G=fresh();G.you=o.you;G.cafe=o.cafe;G.snd=o.snd;shut();save();step()},
 next:nextStep,step,then(){const b=$('bl');if(b)G.blend=b.value.trim()||'골목 아침';cont()},line(){T.i++;FX.tap();line()},ans,am,lu,ni,quiz,spine,sweep,sweepkey:()=>sweep(0),stop,write,
 temp(k){C.temp=k;FX.tap();setup()},bean(k){C.bean=k;FX.tap();setup()},grind,redo(){G.today.redo=true;shot()},fillv,fill(k){C.fill.push(k);tone(420,.16,.05);fillv()},empty(){C.fill=[];fillv()},finish,give,artredo(){const cb=U.art.cb;latte(cb)},artdone,
 read(i){U.more=false;read(i)},under,more(i){U.more=true;const n=+i;if(G.pg[n]>=BOOK[n].ch.length&&!U.rd[2])U.rd[2]=true;read(i)},me,book,shop,wish,shut,gear:k=>buy(G.gear,k,GEAR[k].c),menu:k=>buy(G.menu,k,MENU[k].c),snd(){G.snd=!G.snd;hud();save()}};
A.giftb=k=>{const cr=Object.keys(CROP).find(c=>CROP[c].n===k);if(cr?!G.crop[cr]:!G.bag[k])return;cr?G.crop[cr]--:G.bag[k]--;const w=C.o.w;G.a[w]=(G.a[w]||0)+2;FX.good();document.querySelectorAll('[data-a=giftb]').forEach((e,i)=>{if(i)e.remove()});document.querySelector('[data-a=giftb]').outerHTML=`<p class="small c">${k} 선물에 눈이 동그래졌다. 어떻게 건넬까?</p>`};
/* 저장된 자리에서 이어 하기 */
function step2(){strip();G.ffd?newDay():step()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset.k)});
document.addEventListener('pointerdown',e=>{if(e.target.closest('[data-hold]')){e.preventDefault();press()}});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,()=>{if(Q?.hold&&Q.on)stop()});
document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-hold]'))e.preventDefault()});
document.addEventListener('keydown',e=>{const t=e.target,s=$('sheet');if(e.repeat)return;if(t.matches?.('[data-hold]')&&(e.key===' '||e.key==='Enter')){e.preventDefault();press()}if(t.matches?.('g[data-a]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();A[t.dataset.a](t.dataset.k)}
 if(!s.hidden){if(e.key==='Escape')shut();if(e.key==='Tab'){const f=[...s.querySelectorAll('button:not(:disabled)')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length]?.focus()}}});
document.addEventListener('keyup',e=>{if((e.key===' '||e.key==='Enter')&&Q?.hold&&Q.on)stop()});
document.addEventListener('input',e=>{if(e.target.id==='cafe'){G.cafe=e.target.value||'한 장 더';hud();draw()}if(e.target.id==='nm')G.you=e.target.value});

function boot(d){if(PD){if(ok(d?.G))load(d.G);U.title=true;const go=()=>{if(go.x)return;go.x=1;PD.ready()};setTimeout(go,4000);link().finally(go);return}if(ok(d?.G)){load(d.G);if(d.on&&G.day)step2();else title()}else title();link()}
async function link(){try{const db=await window.claude?.use?.('db'),u=await window.claude?.use?.('user'),id=u&&await u.id();if(!db||!id)return;const ref=db.doc('data/users/'+id+'/one'),s=await ref.get(),o=s.exists?s.data():null;
 if(ok(o)&&o.t>(G.t||0)&&U.title&&!G.end){load(o);if(!PD)title()}else if(!s.exists&&s.metadata?.fromCache)return;store=ref;if(G.t>(o?.t||0))push()}catch{}}
