// 두 모드가 함께 쓰는 것: 회사, 돈 표기, 창, 꽃, 이야기, 첫 화면
const $=i=>document.getElementById(i),A0=1e8,FB=.00015,FS=.00215;
const SP=[
{k:0,p:52000,v:9e10,name:'두부은행',s:'두부',taste:'순한맛',art:'tofu',ds:'말랑해 보여도 속이 단단해요.',up:['두부은행 적금에 손님이 줄을 섰어요','두부은행, 이번에도 야무지게 벌었대요'],dn:['두부은행 금고 문이 물러졌대요','두부은행, 기대보다 덜 벌었대요']},
{k:0,p:31000,v:5e10,name:'호빵전력',s:'호빵',taste:'순한맛',art:'bun',ds:'겨울이든 여름이든 꾸준히 따끈해요.',up:['호빵전력, 찜통을 새로 늘렸어요','호빵전력, 따끈한 계약을 따냈어요'],dn:['호빵전력 찜통이 고장 났어요','호빵전력, 팥값이 올라 울상이에요']},
{k:1,p:84000,v:1.5e11,name:'만두중공업',s:'만두',taste:'중간맛',art:'mandu',ds:'속이 꽉 찼지만 가끔 옆구리가 터져요.',up:['만두중공업, 왕만두 천 척을 주문받았어요','만두중공업, 주름 기술로 상을 받았어요'],dn:['만두중공업, 옆구리 터짐 사고가 났어요','만두중공업, 큰 주문이 취소됐어요']},
{k:1,p:24000,v:8e10,name:'붕어빵항공',s:'붕어빵',taste:'중간맛',art:'fish',ds:'하늘을 헤엄쳐요. 바람을 많이 타요.',up:['붕어빵항공, 연휴 표가 몽땅 팔렸어요','붕어빵항공, 슈크림 노선이 대박 났어요'],dn:['붕어빵항공, 꼬리가 타서 출발이 늦어요','붕어빵항공, 기름값에 땀을 뻘뻘 흘려요']},
{k:2,p:17000,v:1.2e11,name:'떡볶이엔터',s:'떡볶이',taste:'매운맛',art:'tteok',ds:'화끈하게 오르고 화끈하게 내려요.',up:['떡볶이엔터 새 노래가 1등을 했어요','떡볶이엔터, 온 동네가 따라 춤춰요'],dn:['떡볶이엔터, 공연이 너무 매워 취소됐어요','떡볶이엔터 간판스타가 쉬겠대요']},
{k:2,p:9000,v:9e10,name:'탕후루바이오',s:'탕후루',taste:'매운맛',art:'tang',ds:'반짝반짝한데 잘 깨져요.',up:['탕후루바이오, 안 녹는 설탕을 찾았대요','탕후루바이오 연구가 한 고비 넘었어요'],dn:['탕후루바이오 실험이 와장창 깨졌어요','탕후루바이오, 달기만 했다는 소문이에요']}];
const won=x=>{x=Math.round(x);const a=Math.abs(x),e=Math.floor(a/1e8),m=Math.floor(a%1e8/1e4);return(x<0?'-':'')+(a<1e6?a.toLocaleString()+'원':[e?e+'억':'',m?m.toLocaleString()+'만':''].filter(Boolean).join(' ')+'원')};
const pw=x=>(x>0?'+':'')+won(x),sg=(x,d=1)=>(x>0?'+':'')+(x*100).toFixed(d)+'%',cl=x=>x>0?'up':x<0?'dn':'',num=x=>x.toLocaleString();
const bat=w=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c%28>0},iga=w=>w+(bat(w)?'이':'가'),eun=w=>w+(bat(w)?'은':'는'),eul=w=>w+(bat(w)?'을':'를');
const wait=ms=>new Promise(r=>setTimeout(r,ms)),still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// 없앤 기능(미션·알림)이 남긴 저장을 치운다
try{for(const k of['seed-mission-v1','seed-alert-v1','seed-alert-v1-log'])localStorage.removeItem(k)}catch{}
let noSave=false,frozen=false;const store=(k,v)=>{if(frozen&&v!==undefined)return;try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{if(v!==undefined)noSave=true;return null}};
const FL=Object.assign({n:0,k:{}},store('seed-flowers-v1')||{});
const bloom=k=>{if(FL.k[k])return false;FL.k[k]=1;FL.n++;store('seed-flowers-v1',FL);return true};
function open(h,wide){$('body').innerHTML=h;$('dbar').hidden=!!$('no');$('dlg').className=wide?'wide':'';if(!$('dlg').open)$('dlg').showModal();$('body').focus({preventScroll:true});$('body').scrollTop=0;trap()}
const close=()=>{if($('dlg').open)$('dlg').close()};
// 창 위쪽 '돌아가기'. 앞 화면이 있으면 그리로, 없으면 창을 닫는다. 고르기 창(흔들기)에서는 숨긴다
$('dback').onclick=()=>{const e=['lbk2','uNo'].map($).find(Boolean);if(e)return e.click();const k=$('ok');if(k&&mode==='day'&&Day.S&&!Day.S.open&&!Day.S.done){close();return $('dbk').click()}if(k&&k.textContent==='오늘 일지 보기')return k.click();close()};
let mode='home';function show(m){mode=m;for(const k of['home','day','study','life'])$(k).hidden=k!==m;document.body.className=m;scrollTo(0,0);trap()}
// 폰의 뒤로 가기를 누르면 화면을 나가지 않고, 전체보기 → 창 → 놀이 화면 → 첫 화면 순서로 하나씩 돌아간다
function trap(){if(mode==='home'&&!$('dlg').open)return;try{if(!history.state||!history.state.seed)history.pushState({seed:1},'')}catch{}}
addEventListener('popstate',()=>{if(Big.on)Big.close();else if($('dlg').open){if(!$('dbar').hidden)$('dback').click()}else if(mode!=='home'){const b=$({day:'dbk',study:'sbk',life:'lbk'}[mode]);b&&b.click()}trap()});
// 이야기 네 컷
function story(done){const box=c=>pic({W:360,H:230,...c}),wv=(y,c='#fff',o=.7)=>ln(`M-20 ${y}`+'q9-5 18 0t18 0'.repeat(12),2,c,` opacity="${o}"`);
 const C=[
 [{bg:`${wash(-5,-5,370,240,'#bfe6f7','#fdf3df')}${cloud(40,22,.9)}${cloud(270,38,.7)}${pt('M-10 124Q60 92 140 116T370 102V240H-10Z','#b4d99a')}${pt('M-10 142Q90 118 190 136T370 126V240H-10Z','#92c47c')}${[[24,132,.6],[318,120,.8],[346,128,.6]].map(([x,y,q])=>at(x,y,q,bs('M-3 0V-12H3V0Z','#c98f5f',1.300)+bs('M0-66L14-42H8L20-22H11L24-6H-24L-11-22H-20L-8-42H-14Z',LF,1.400))).join('')}${rc(-10,150,380,90,'#7fcbe8')}${wv(162,'#fff',.8)}`,ch:[{a:'back',x:160,y:199,s:1,o:{item:stone()}}],fg:`${pt('M-10 176q9-5 18 0'+'t18 0'.repeat(20)+'V240H-10Z','#7fcbe8')}${wv(177,'#fff',.95)}${wv(194)}${wv(210)}${wv(225)}`},'수달은 제일 아끼는 돌멩이를 품고 다닌다고 한다.'],
 [{bg:`${wash(-5,-5,370,240,'#fff0b8','#ffd98f')}${rays(180,130,360,230,'#fff',.5)}${el(180,130,120,112,'url(#gw)')}${spark(92,70,.9,'#fff')}${spark(272,96,.7,'#fff')}${spark(250,48,.5,'#fff')}`,ch:[{n:2,d:760,r:[100,20,160,200],g:f=>shade(182,205,58)+seed(180,204-f*5,1.700,'joy',1.010,f)}]},'수달 달수가 품은 건 땀 흘려 모은 1억. 이름은 시드.'],
 [{bg:`${wash(-5,-5,370,240,'#454f90','#8289c6')}${stars(0,50,360,80,22)}${moon(318,74,1.300)}${town(-10,372,196,'#363d75','#ffe39a',1.400)}${rc(-10,192,380,60,'#5b6496')}`,ch:[{a:'parrot',x:196,y:206,s:.86},{n:2,d:240,r:[236,110,124,110],g:f=>shade(312,213,46)+at(240,136,.82,bite('mad',f))},{a:'coon',x:80,y:218,s:.98}]},'그런데 시장에는, 시드를 노리는 녀석들이 있다.'],
 [{bg:`${wash(-5,-5,370,240,'#ffe3d2','#ffc0a2')}${rays(100,104,360,230,'#fff',.42)}`,ch:[{n:2,d:340,r:[-4,110,80,120],g:f=>seed(24,220,.62,'mad',1.010,f)},{a:'mad',x:98,y:216,s:1.02}]},'','지킨다.<br>돈도, 마음도,<br>우리 집도.']],
 W0=(k,m,n,t)=>`<div class="who">${k==='bite'?pic({W:100,H:100,bg:rc(0,0,100,100,'#d3eeb0'),ch:[{n:2,d:260,r:[0,0,100,100],g:f=>at(4,26,.6,bite('mad',f))}]},'av'):who(k,m)}<div><h3>${n}</h3><p>${t}</p></div></div>`;
 open(`<div class="cuts">${C.map(c=>`<figure>${box(c[0])}${c[1]?`<figcaption>${c[1]}</figcaption>`:''}${c[2]?`<p class="bub">${c[2]}</p>`:''}</figure>`).join('')}</div>
 <h3>달수를 괴롭히는 녀석들</h3>${W0('coon','eat','야금이','야금은행 직원. 사고팔 때는 수수료를, 돈을 빌려주면 이자를 야금야금 먹는다.')}${W0('bite','','꽉이','산 값보다 내려가면 달수를 꽉 문다. 이걸 “물렸다”고 한다.')}${W0('parrot','wow','카더라','“안 사면 늦는다 카더라!” 들은 말을 퍼뜨린다.')}
 <h3>달수의 이웃들</h3>${W0('sloth','zz','느릿 선배','십 년 전에 산 주식을 아직 들고 있다. 뭘 샀는지는 잊었다.')}${W0('hog','sad','고슴도치 대리님','장이 흔들리면 가시가 선다.')}${W0('mole','ok','두더지 반장님','새벽부터 일한다. 일당은 절대 안 빠진다.')}${W0('alpaca','side','알파카 부장님','꼭 차트 볼 때 지나간다.')}
 <p class="wish">행복한 트레이더가<br>많아졌으면 좋겠다.</p><button id="go" class="main">시드 지키러 가기</button>`);$('go').onclick=()=>{store('seed-intro-v3',1);close();done&&done()}}
// 집에서 흘러나오는 만담. 집이 보이는 동안 한 줄씩 지나간다. 이웃 말은 얼굴과 함께 뜬다
const HEAD=[[168,108],[174,131],[160,136],[163,108],[152,108],[212,140],[98,134]];let gabN=0,gabT=0,gabU=[];
function gab(t){const id=++gabN,box=$('hR'),b=document.createElement('span'),a=document.createElement('span');clearTimeout(gabT);b.className='bub gb';a.className='ga';b.hidden=a.hidden=true;box.append(b,a);
 const ok=()=>id===gabN&&mode==='home',run=()=>{if(!ok())return;if(document.hidden||$('dlg').open)return void(gabT=setTimeout(run,3000));
  const at=k=>k.h===undefined?!k.c&&(!k.x||isX())&&!(t<3&&(k.p==='bath'||k.p==='bed')):k.h===t;let L=SKIT.filter((k,i)=>at(k)&&!gabU.includes(i));if(!L.length){gabU=[];L=SKIT.filter(at)}const own=L.filter(k=>k.h===t),P0=own.length&&Math.random()<.5?own:L,k=P0[Math.random()*P0.length|0];gabU.push(SKIT.indexOf(k));let j=0;
  const go=()=>{if(!ok())return;if(j>=k.l.length){b.hidden=a.hidden=true;gabT=setTimeout(run,8000);return}const[w,x,m]=k.l[j++],me=w==='d';b.className='bub gb'+(me?'':' r');b.textContent=x;const n=document.createElement('b');n.textContent=me?k.p&&j===1?PLACE[k.p]:'':Day.NAME[w];if(n.textContent)b.prepend(n);b.hidden=false;a.hidden=me;if(!me)a.innerHTML=who(w,m||undefined);
   if(me){const W=box.clientWidth,H=box.clientHeight,[hx,hy]=HEAD[t],bw=b.offsetWidth,l=Math.max(6,Math.min(W-bw-6,hx/360*W-bw*.42));b.style.cssText=`left:${l}px;bottom:${(1-hy/250)*H+8}px;--t:${Math.max(14,Math.min(bw-22,hx/360*W-l-6))}px`}else b.style.cssText='';
   gabT=setTimeout(go,1700+x.length*95)};go()};gabT=setTimeout(run,1300)}
// 첫 화면: 달수네 집이 그대로 보인다
let homeT=0;function home(){Day.halt();show('home');close();Dalsu.flush();const d=store('seed-day-v1'),v=store('seed-live-v1'),has=!!(v&&v.live&&v.pos),t=has&&v.home!==undefined?v.home:3,net=has?(v.tot===undefined?v.start:v.tot):A0,p=net-A0;
 $('logo').innerHTML=seedArt('joy',1.01);$('hR').innerHTML=roomPic(t,net/A0)+`<span class="tag">${homeIc(t)}${HOMES[t].n}</span>`;gab(t);
 $('hM').innerHTML=(has?`<button id="hA">내 계좌 ›<b>${won(net)}</b><span class="${cl(p)}">1억에서 ${pw(p)}${v.debt?` · 빌린 돈 ${won(v.debt)}`:''}${v.pay>0?` · 월급 ${won(v.pay)}`:''}</span></button>`:`<div>처음 받는 시드<b>${won(net)}</b><span>지키면 집도 그대로, 잃으면 이사해요</span></div>`)+'<button id="hG">집과 대출</button>';if(has)$('hA').onclick=()=>{$('hA').firstChild.textContent='계좌 여는 중';setTimeout(()=>{Day.peek();Day.acct()},30)};
 $('hG').onclick=$('hR').onclick=()=>{if(has){$('hG').textContent='문 여는 중';setTimeout(()=>{Day.peek();House.sheet()},30)}else{Day.peek();House.sheet()}};
 const now=()=>{if(mode!=='home')return clearInterval(homeT);const e=$('hN');if(e)e.textContent=hhmmss();const o=$('hO');if(o){const k=Day.nowK(),h=[['k','국장'],['u','미장']].map(([m,t])=>{const s=Sess.at(m,k.g,k.s/60);return`${t} ${s.t}`}).join(' · ');if(o.textContent!==h)o.textContent=h}};$('hV').innerHTML=`<b>실시간 장</b><span><i class="dot"></i>지금 <em id="hN"></em></span><span id="hO"></span>`;now();clearInterval(homeT);homeT=setInterval(now,1000);
 Dalsu.card();$('hD').innerHTML='<b>4분 연습</b><span>하루 장을 4분에</span>';$('hS').innerHTML='<b>차트 공부방</b><span>매매법 32가지와 원칙</span>';
$('hB').innerHTML=`저장 백업<small>${Backup.note(has)}</small>`;$('hB').onclick=()=>Backup.show();$('hC').innerHTML=(d&&!d.done&&d.open?`<button data-c="day">4분 연습 이어서 하기 (${d.t?hhmmF(d.t):'09:00'})</button>`:'');
 store('seed-ping',1);$('hF').textContent=noSave?'이 브라우저에는 저장이 안 돼요. 창을 닫으면 지금까지 한 게 사라져요.':FL.n?`지금까지 핀 행복 꽃 ${FL.n}송이`:'돈과 마음을 둘 다 지키면 창가에 꽃이 한 송이 피어요.'}
const hhmmF=t=>{const x=540+Math.min(390,Math.floor(t/SUB));return String(x/60|0).padStart(2,'0')+':'+String(x%60).padStart(2,'0')},hhmmss=()=>{const s=Day.nowK().s;return[s/3600|0,s/60%60|0,s%60].map(x=>String(x).padStart(2,'0')).join(':')};
// 이 게임은 차트만 보고 한다는 안내. 처음 들어갈 때 한 번, 그 뒤로는 첫 화면에서 다시 볼 수 있다
const noticePic=()=>{let k='';const C=[[62,70],[70,64],[66,80],[80,74],[76,92],[92,86],[88,104],[104,98],[100,116]];C.forEach(([a,b],i)=>{const u=b>=a,x=136+i*12.500;k+=ln(`M${x} ${150-Math.max(a,b)-5}V${150-Math.min(a,b)+5}`,1.700,u?'#e0483f':'#3f7fd6')+rc(x-3.800,150-Math.max(a,b),7.600,Math.max(3,Math.abs(a-b)),u?'#e0483f':'#3f7fd6',0,1.500)});
 return pic({W:360,H:176,bg:`${wash(-5,-5,370,190,'#fff6e2','#ffe6c6')}${plank(-5,148,370,40,'#efc794')}${bl0('M-5 148H365',1.800)}
 ${bl0('M142 130L132 166M226 130L236 166',4.500,'#b07a50')}${bx(120,20,128,112,'#fffdf8',10,2.200)}${bl0('M128 54H240M128 80H240M128 106H240',1,'#f0dfc8')}${k}${ln('M134 92Q160 84 184 72T238 40',2.200,'#d08114')}${txt('차트',184,16,0)}
 ${at(272,84,1,bs('M4 4L30-6 38 40 10 48Z',WH,1.800)+ln('M12 10l14-5M14 17l15-5M16 24l14-5',1.500,'#a39a9e'),-8)}${at(306,78,1,bs('M0 2H30V50H0Z','#fff',1.800)+rc(5,8,20,4,'#c9c1c4')+rc(6,28,4,12,'#a9c8e8')+rc(13,22,4,18,'#a9c8e8')+rc(20,17,4,23,'#a9c8e8'),7)}
 ${bs('M258 112H350V160H258Z','#dcb17c',1.800)}${bs('M258 112L250 122H342L350 112Z','#e6c192',1.800)}${txt('안 봐요',304,144,16,'#8a5f3c')}${txt('뉴스',282,76,12,'#8a5f3c','middle',-10)}${txt('실적',326,72,12,'#8a5f3c','middle',6)}`,ch:[{a:'point',x:56,y:164,s:.88}]},'','차트판을 가리키는 달수와, 상자에 넣어 둔 신문과 보고서')};
function notice(done){open(`<figure class="end">${noticePic()}</figure><h2 class="c">오직 차트로 하는 게임이에요</h2><p>뉴스나 회사 실적을 보고 살지 말지 고르는 게임이 아니에요. 봉, 이동평균선, 거래량, 매물대, RSI만 보고 스스로 판단해요.</p><div class="tip"><b>장중에는 뉴스가 없어요</b>크게 움직인 이유는 장이 끝난 다음 일지에서 재미로만 볼 수 있어요. 카더라가 떠드는 말도 근거가 되지 않아요.</div><div class="tip"><b>진짜 투자는 차트만으로 안 돼요</b>시장, 돈의 길, 재료, 회사까지 같이 봐요. 차트 공부방의 ‘종합’에 정리해 뒀어요.</div><p class="sub">회사와 주가는 모두 가상이에요. 게임 결과가 실제 투자 수익을 보장하지 않아요.</p><button id="nok" class="main">차트만 볼게요</button>`);$('nok').onclick=()=>{store('seed-chart-v1',1);close();done&&done()}}
const first=f=>{const g=()=>store('seed-chart-v1')?f():notice(f);store('seed-intro-v3')?g():story(g)};
paint0();
