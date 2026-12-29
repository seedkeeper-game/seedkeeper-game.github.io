// 장 바꾸기. 분위기(상승·하락·횡보)와 종목(골목 셋)을 골라 새 차트로 옮긴다. 계좌는 하나로 이어진다
// S.mk = {s:골목 번호, m:분위기, seed, d:옮긴 날}. 없으면 처음부터 열려 있던 원래 장
const MOOD_D=60,SETS=[SP.slice(),[
{k:0,p:47000,v:8e10,name:'푸딩은행',s:'푸딩',taste:'순한맛',art:'pud',ds:'출렁여도 좀처럼 안 쓰러져요.',up:['푸딩은행 저금통이 가득 찼어요','푸딩은행, 이자가 달콤하대요'],dn:['푸딩은행, 숟가락 자국이 났대요','푸딩은행 창구가 흔들렸어요']},
{k:0,p:28000,v:5e10,name:'젤리전력',s:'젤리',taste:'순한맛',art:'jel',ds:'느리지만 말랑하게 버텨요.',up:['젤리전력, 투명한 발전소를 열었어요','젤리전력, 여름 주문이 밀렸어요'],dn:['젤리전력, 더위에 조금 녹았어요','젤리전력, 정전이 잠깐 있었어요']},
{k:1,p:76000,v:1.4e11,name:'도넛중공업',s:'도넛',taste:'중간맛',art:'don',ds:'돌고 돌아 제자리로 와요. 가끔 크게 돌아요.',up:['도넛중공업, 초대형 튜브를 수주했어요','도넛중공업, 구멍 기술 특허를 땄어요'],dn:['도넛중공업, 구멍이 너무 커졌대요','도넛중공업, 설탕값이 올랐어요']},
{k:1,p:33000,v:8e10,name:'마카롱항공',s:'마카롱',taste:'중간맛',art:'mac',ds:'겉은 바삭, 속은 바람을 타요.',up:['마카롱항공, 새 노선이 매진됐어요','마카롱항공, 기내식이 상을 받았어요'],dn:['마카롱항공, 날개에 금이 갔어요','마카롱항공, 안개로 모두 쉬었어요']},
{k:2,p:14000,v:1.1e11,name:'아이스콘엔터',s:'아이스콘',taste:'매운맛',art:'ice',ds:'뜨거우면 금방 녹아내려요.',up:['아이스콘엔터, 여름 노래가 터졌어요','아이스콘엔터 공연이 꽉 찼어요'],dn:['아이스콘엔터, 무대가 녹았대요','아이스콘엔터, 새 앨범이 미뤄졌어요']},
{k:2,p:8200,v:9e10,name:'팝콘바이오',s:'팝콘',taste:'매운맛',art:'pop',ds:'조용하다가 갑자기 튀어요.',up:['팝콘바이오, 실험실에서 펑 소리가 났어요','팝콘바이오, 옥수수가 답을 찾았대요'],dn:['팝콘바이오, 이번엔 안 튀겨졌대요','팝콘바이오, 반이 타 버렸어요']}],[
{k:0,p:39000,v:8e10,name:'김밥통신',s:'김밥',taste:'순한맛',art:'rice',ds:'세모난데 의외로 잘 서 있어요.',up:['김밥통신, 참치맛 요금제가 인기예요','김밥통신, 온 동네가 연결됐어요'],dn:['김밥통신, 김이 눅눅해졌대요','김밥통신, 포장이 잘못 뜯겼어요']},
{k:0,p:22000,v:5e10,name:'우유화학',s:'우유',taste:'순한맛',art:'milk',ds:'매일 아침 꾸준히 배달돼요.',up:['우유화학, 고소한 신소재를 만들었어요','우유화학, 아침 주문이 늘었어요'],dn:['우유화학, 날짜가 지나 버렸대요','우유화학, 조금 쏟았어요']},
{k:1,p:91000,v:1.5e11,name:'계란전자',s:'계란',taste:'중간맛',art:'egg',ds:'단단해 보여도 조심히 다뤄야 해요.',up:['계란전자, 노른자 칩이 불티나요','계란전자, 새 껍데기를 공개했어요'],dn:['계란전자, 껍데기에 금이 갔어요','계란전자, 신제품이 덜 익었대요']},
{k:1,p:27000,v:8e10,name:'치즈건설',s:'치즈',taste:'중간맛',art:'chz',ds:'쭉쭉 늘어나는데 구멍도 있어요.',up:['치즈건설, 늘어나는 다리를 지었어요','치즈건설, 큰 공사를 따냈어요'],dn:['치즈건설, 벽에 구멍이 났어요','치즈건설, 공사가 굳어 버렸대요']},
{k:2,p:12000,v:1.2e11,name:'컵라면게임즈',s:'컵라면',taste:'매운맛',art:'cup',ds:'3분 만에 끓고 3분 만에 식어요.',up:['컵라면게임즈, 새 게임이 3분 만에 매진됐어요','컵라면게임즈, 밤샘 손님이 몰렸어요'],dn:['컵라면게임즈, 물 조절에 실패했대요','컵라면게임즈, 서버가 불었어요']},
{k:2,p:7600,v:9e10,name:'사이다로봇',s:'사이다',taste:'매운맛',art:'soda',ds:'흔들면 솟구쳐요. 김이 빠지기도 해요.',up:['사이다로봇, 속 시원한 발표를 했어요','사이다로봇, 로봇이 트림을 배웠어요'],dn:['사이다로봇, 김이 빠졌대요','사이다로봇, 뚜껑이 안 열렸어요']}]];
Object.assign(FD,{
pud:()=>uni(['M29 32Q50 24 71 32L82 80Q50 94 18 80Z'],'#ffe08a',FW)+clip('M29 32Q50 24 71 32L82 80Q50 94 18 80Z',pt('M10 20H90V42Q82 54 74 44 66 38 58 47 50 54 42 45 34 38 26 47 18 54 10 42Z','#a9662f')),
jel:()=>uni(['M14 80C10 48 26 24 50 24S90 48 86 80Q68 90 50 86 32 90 14 80Z'],'#a6e39a',FW)+ln('M29 44q5-9 14-11',4,'#fff'),
don:()=>uni([E(50,56,41,34)],'#e9b56f',FW)+pt('M14 50C16 30 32 23 50 23S84 30 86 50C80 62 73 55 66 60 58 66 52 58 44 62 34 67 30 57 24 60 18 62 14 56 14 50Z','#ff9fb4')+uni([E(50,37,10,6)],'#fff6ea',3)+ln('M28 40l5-3M70 36l4 4M24 50l3 4M76 50l-4 3',3.2,'#fff'),
mac:()=>uni(['M10 76Q10 88 26 88H74Q90 88 90 76V68H10Z'],'#c7a6ec',FW)+uni(['M8 58H92V70H8Z'],'#fff6e4',FW)+uni(['M8 60C8 34 28 20 50 20S92 34 92 60Z'],'#d5b8f5',FW),
ice:()=>uni(['M28 56H72L50 100Z'],'#e8b56b',FW)+ln('M36 62L54 90M64 62L46 90',2.4,'#b9813f')+uni([E(50,38,30,27)],'#bfe9f5',FW)+ln('M30 32q4-9 13-11',4,'#fff'),
pop:()=>uni([E(28,34,13),E(48,25,14),E(70,33,13),E(38,41,12),E(60,41,12)],'#fff2c4',FW)+uni(['M20 44H80L73 92H27Z'],'#fff',FW)+pt('M31 47H41L42 90H33ZM59 47H69L67 90H58Z','#ff7d74'),
rice:()=>uni(['M50 16Q58 16 63 25L90 73Q95 87 81 87H19Q5 87 10 73L37 25Q42 16 50 16Z'],'#fff',FW)+uni(['M36 72H64V87H36Z'],'#3c4a45',3),
milk:()=>uni(['M26 42L38 22H62L74 42V90H26Z'],'#fff',FW)+pt('M28 76H72V88H28Z','#8cc8f0')+uni(['M36 12H64V24H36Z'],'#8cc8f0',FW)+ln('M26 42H74',3,K),
egg:()=>uni(['M12 60C6 44 20 40 26 30 36 14 54 24 66 22 84 22 84 38 90 50 98 68 82 74 74 84 60 94 48 84 34 88 18 88 18 72 12 60Z'],'#fff',FW)+uni([E(50,55,25,23)],'#ffc93c',3)+ln('M35 46q4-7 11-9',3.4,'#fff'),
chz:()=>uni(['M8 56L78 22Q92 34 92 50V84H8Z'],'#ffd45c',FW)+ln('M8 56H92',3,K)+[[24,75,5],[80,73,6],[74,40,5]].map(([x,y,r])=>el(x,y,r,r*.8,'#e9a92f')).join(''),
cup:()=>ln('M34 24q-6-8 0-14M50 22q-6-8 0-14M66 24q-6-8 0-14',3.4,'#c9b8a8')+uni(['M20 40H80L71 92H29Z'],'#ff8a6a',FW)+pt('M23 50H77L76 57H24Z','#fff')+uni(['M15 30H85V42H15Z'],'#fff2dc',FW),
soda:()=>uni(['M26 24Q50 14 74 24V84Q50 96 26 84Z'],'#7ed0b0',FW)+pt('M28 30Q50 38 72 30V38Q50 46 28 38Z','#fff')+uni([E(50,24,22,6)],'#e3ecee',3)});
Object.assign(FP,{pud:[50,65],jel:[50,60],don:[50,69],mac:[50,43],ice:[50,39],pop:[50,64],rice:[50,54],milk:[50,56],egg:[50,53],chz:[50,66],cup:[50,70],soda:[50,60]});
// 미국 거리. 어느 골목으로 옮겨도 미장 종목은 같다. 값은 원으로 바꿔서 보여 준다
const US=[
{k:0,p:240000,v:2.4e11,name:'햄버거소프트',s:'햄버거',taste:'순한맛',art:'burg',ds:'층층이 쌓여 있어 잘 안 무너져요.',up:['햄버거소프트, 새 프로그램이 불티나요','햄버거소프트, 온 세계가 구독했어요'],dn:['햄버거소프트, 접속이 잠깐 끊겼어요','햄버거소프트, 기대보다 덜 벌었대요']},
{k:0,p:96000,v:1.2e11,name:'베이글음료',s:'베이글',taste:'순한맛',art:'bagel',ds:'밋밋해도 매일 팔려요.',up:['베이글음료, 배당을 늘렸어요','베이글음료, 아침마다 줄이 길어요'],dn:['베이글음료, 밀가루값이 올랐어요','베이글음료, 새 맛이 안 팔렸대요']},
{k:1,p:215000,v:3e11,name:'피자반도체',s:'피자',taste:'중간맛',art:'pizza',ds:'여덟 조각이 다 뜨거워요. 가끔 식어요.',up:['피자반도체, 주문이 내년까지 찼어요','피자반도체, 새 칩이 바삭하대요'],dn:['피자반도체, 재고가 식어 버렸대요','피자반도체, 큰손님이 주문을 줄였어요']},
{k:1,p:142000,v:1.4e11,name:'타코우주',s:'타코',taste:'중간맛',art:'taco',ds:'위로 솟는데 속이 자주 쏟아져요.',up:['타코우주, 로켓이 제자리에 내려앉았어요','타코우주, 달까지 배달을 땄어요'],dn:['타코우주, 발사가 또 미뤄졌어요','타코우주, 로켓이 조금 기울었대요']},
{k:2,p:150000,v:3.4e11,name:'핫도그모터스',s:'핫도그',taste:'매운맛',art:'hotd',ds:'달릴 때는 무섭게 달려요.',up:['핫도그모터스, 스스로 가는 차가 나왔어요','핫도그모터스, 예약이 하루 만에 찼어요'],dn:['핫도그모터스, 차를 다시 불러들였어요','핫도그모터스, 사장님 말 한마디에 흔들렸어요']},
{k:2,p:47000,v:1.6e11,name:'팬케이크로봇',s:'팬케이크',taste:'매운맛',art:'panc',ds:'뒤집히는 건 한순간이에요.',up:['팬케이크로봇, 손님이 두 배로 늘었어요','팬케이크로봇, 큰 공장이 관심을 보였대요'],dn:['팬케이크로봇, 한쪽이 타 버렸대요','팬케이크로봇, 뒤집다가 멈췄대요']}];
Object.assign(FD,{
burg:()=>uni(['M12 74H88V80Q88 92 74 92H26Q12 92 12 80Z'],'#e9b56f',FW)+uni(['M9 62Q9 56 16 56H84Q91 56 91 62V68Q91 76 84 76H16Q9 76 9 68Z'],'#9a5a3a',FW)+pt('M8 52H92L86 61 78 55 70 62 60 55 50 62 40 55 30 62 22 55 14 61Z','#8ccf6a')+uni(['M10 52C10 28 28 16 50 16S90 28 90 52Z'],'#f0b765',FW)+ln('M32 27l4 2M48 22l5 1M66 28l4-1',3,'#fff3d6'),
bagel:()=>uni([E(50,56,41,35)],'#d99a54',FW)+uni([E(50,40,12,7)],'#fff6ea',3)+ln('M24 44l4 3M20 58l5 1M34 28l4 3M66 30l4-2M74 44l5-2M80 58l-5 2M60 82l3-4M36 82l3-4',2.800,'#fff1cf'),
pizza:()=>uni(['M12 28Q50 8 88 28L54 92Q50 97 46 92Z'],'#ffd45c',FW)+uni(['M8 30Q50 4 92 30L88 40Q50 20 12 40Z'],'#d98f4e',FW)+[[36,46,6],[64,46,6],[50,80,5]].map(([x,y,r])=>el(x,y,r,r,'#e2614a')).join(''),
taco:()=>uni(['M10 74C10 40 28 22 54 22S94 44 94 74Z'],'#8ccf6a',FW)+[[34,34,6],[54,25,6],[74,36,6]].map(([x,y,r])=>el(x,y,r,r,'#e2614a')).join('')+uni(['M6 80C6 48 24 32 48 32S88 50 88 80Q48 90 6 80Z'],'#f3c25b',FW),
hotd:()=>uni(['M12 48H88Q96 62 88 76 80 88 64 88H36Q20 88 12 76 4 62 12 48Z'],'#e9b56f',FW)+uni(['M12 34H88Q98 34 98 44T88 54H12Q2 54 2 44T12 34Z'],'#d8583f',FW)+ln('M14 45q6-8 12 0t12 0 12 0 12 0 12 0 12 0',4,'#ffd84d'),
panc:()=>uni([E(50,80,40,13)],'#d98f4e',FW)+uni([E(50,66,40,14)],'#e6a45d',FW)+uni([E(50,50,40,16)],'#f0b765',FW)+pt('M22 44Q50 32 78 44 80 52 72 52 68 64 63 53 50 58 38 53 33 68 29 52 20 52 22 44Z','#a9562c')+uni(['M40 28H60V40H40Z'],'#fff0a8',3)});
Object.assign(FP,{burg:[50,40],bagel:[50,68],pizza:[50,60],taco:[46,62],hotd:[50,70],panc:[50,66]});
const SETN=['분식 골목','디저트 골목','편의점 골목'],MOOD={'':'보통장',up:'상승장',dn:'하락장',sd:'횡보장'};
// 옮기기 전 골목의 기록에는 골목 번호(s)가 붙어 있다
const SQ=x=>x.i>5?US[x.i-6]:x.s!==undefined&&SETS[x.s]?SETS[x.s][x.i]:SP[x.i],SQK=k=>{const[s,i]=String(k).split('-'),n=+(i===undefined?s:i);return n>5?US[n-6]:i===undefined?SP[n]:SETS[+s][n]};
const mkKey=m=>m?[m.s,m.m,m.seed,m.d].join():'0',setSP=m=>{const L=SETS[m&&SETS[m.s]?m.s:0].concat(W===WL?US:[]);if(SP[0]!==L[0]||SP.length!==L.length){SP.length=0;SP.push(...L)}};
const mkMood=(m,d)=>m&&m.m&&(d===undefined||m.d===undefined||d<=m.d+MOOD_D)?m.m:'',mkName=(m,d)=>`${SETN[m?m.s:0]} ${MOOD[mkMood(m,d)]}`;
const Mkt=(()=>{const L={'':'M4 26L14 16 24 24 34 12 44 22 54 10 64 20 74 14',up:'M4 32L16 25 26 28 40 16 50 20 74 5',dn:'M4 5L16 13 26 9 40 21 50 17 74 32',sd:'M4 18L14 10 24 26 36 10 48 26 60 10 74 20'},W0={'':'그날그날 달라요','up':'오르는 날이 많아요','dn':'내리는 날이 많아요','sd':'오르내리며 제자리'},C={'':'var(--sub)',up:'var(--up)',dn:'var(--dn)',sd:'var(--main)'};
let s=0,m='';
function show(){const c=Day.S.mk;s=c?c.s:0;m=mkMood(c,Day.S.d);Day.hold(1);draw()}
function draw(){const S=Day.S,c=S.mk,y=$('body').scrollTop,h=Object.entries(S.pos),ev=h.reduce((a,[i,o])=>a+(Day.P(+i)*(1-FS)-o.avg*(1+FB))*o.q,0),same=s===(c?c.s:0)&&m===mkMood(c,S.d);
 open(`<h2>장 바꾸기</h2><p>지금은 <b>${mkName(c,S.d)}</b>이에요. 고르면 새 차트로 옮겨 가요.</p>
 ${h.length||S.ord.length?`<div class="tip"><b>옮기기 전에 정리해요</b>${h.length?`가진 주식 ${h.length}개는 지금 값에 팔아요. 손익 <span class="${cl(Math.round(ev))}">${pw(ev)}</span>`:''}${h.length&&S.ord.length?'<br>':''}${S.ord.length?`걸어 둔 예약 ${S.ord.length}개는 취소돼요.`:''}</div>`:''}
 <h3>장 분위기</h3><div class="mkm" role="group" aria-label="장 분위기">${Object.keys(MOOD).map(k=>`<button data-m="${k}" aria-pressed="${k===m}"><svg viewBox="0 0 78 37" aria-hidden="true"><path d="${L[k]}" fill="none" stroke="${C[k]}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${MOOD[k]}</b><small>${W0[k]}</small></button>`).join('')}</div>
 <h3>${S.live?'국장 종목':'종목'}</h3><div class="mks" role="group" aria-label="종목">${SETS.map((l,k)=>`<button data-s="${k}" aria-pressed="${k===s}"><b>${SETN[k]}</b><span>${l.map(x=>svg(food(x.art,k===s?'joy':'ok'),'-6 -6 112 112')).join('')}</span><small>${l.map(x=>x.s).join(', ')}</small></button>`).join('')}</div>
 <p class="sub">${S.live?'내 계좌, 월급, 집, 거래 내역은 그대로 이어져요. ':'연습 장은 1억으로 새로 시작해요. '}${S.live?'미장 종목은 그대로고 차트만 새로 그려요. ':''}${m?`${MOOD[m]}이라고 날마다 ${m==='up'?'오르지는':m==='dn'?'내리지는':'잔잔하지는'} 않아요. ${S.live?'분위기는 두 달쯤 이어지다 풀려요.':''}`:''}</p>
 <div id="mft">${c&&S.live?'<button id="mo0">원래 장으로</button>':''}<button id="mgo" class="main">${same?'새 차트로 옮기기':'이 장으로 옮기기'}</button></div>`);$('body').scrollTop=y;
 $('body').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{m=b.dataset.m;draw()});$('body').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{s=+b.dataset.s;draw()});
 const run=(b,x)=>{b.disabled=true;b.textContent='새 차트를 펴는 중';setTimeout(()=>Day.move(x),40)},go=(b,x)=>Object.keys(Day.S.pos).length||Day.S.ord.length?warn(x,run):run(b,x);$('mgo').onclick=e=>go(e.currentTarget,{s,m});if($('mo0'))$('mo0').onclick=e=>go(e.currentTarget,null)}
// 가진 주식이나 예약이 있으면 옮기기 전에 한 번 더 묻는다
function warn(x,run){const S=Day.S,L=Object.entries(S.pos).map(([i,o])=>({i:+i,q:o.q,g:(Day.P(+i)*(1-FS)-o.avg*(1+FB))*o.q})),t=L.reduce((a,z)=>a+z.g,0),n=S.ord.length;
 open(`<h2>${L.length?S.live?'가진 주식이 모두 팔려요':'가진 주식이 사라져요':'걸어 둔 예약이 취소돼요'}</h2><p>${S.live?`장을 바꾸면 ${L.length?'가진 주식을 <b>지금 값에 바로 팔아요.</b> 되돌릴 수 없어요.':'예약은 모두 지워져요.'}`:'연습 장은 1억으로 새로 시작해요. 지금 하던 연습은 끝나요.'}</p>
 ${L.length?`<dl class="spc mkw">${L.map(z=>`<div><dt>${SP[z.i].name}</dt><dd>${num(z.q)}주 <span class="${cl(Math.round(z.g))}">${pw(z.g)}</span></dd></div>`).join('')}${L.length>1?`<div><dt>모두</dt><dd><span class="${cl(Math.round(t))}">${pw(t)}</span></dd></div>`:''}</dl><p class="sub">수수료와 세금을 뺀 손익이에요. 파는 순간 값이 조금 달라질 수 있어요.</p>`:''}${L.length&&n?`<p class="sub">걸어 둔 예약 ${n}개도 취소돼요.</p>`:''}
 <div id="mft"><button id="mwn">그만두기</button><button id="mwy" class="main">${L.length&&S.live?'팔고 옮기기':'그래도 옮기기'}</button></div>`);
 $('mwn').onclick=draw;$('mwy').onclick=e=>run(e.currentTarget,x)}
return{show}})();
