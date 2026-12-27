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
const SETN=['분식 골목','디저트 골목','편의점 골목'],MOOD={'':'보통장',up:'상승장',dn:'하락장',sd:'횡보장'};
// 옮기기 전 골목의 기록에는 골목 번호(s)가 붙어 있다
const SQ=x=>x.s!==undefined&&SETS[x.s]?SETS[x.s][x.i]:SP[x.i],SQK=k=>{const[s,i]=String(k).split('-');return i===undefined?SP[+s]:SETS[+s][+i]};
const mkKey=m=>m?[m.s,m.m,m.seed,m.d].join():'0',setSP=m=>{const L=SETS[m&&SETS[m.s]?m.s:0];if(SP[0]!==L[0])L.forEach((x,i)=>SP[i]=x)};
const mkMood=(m,d)=>m&&m.m&&(d===undefined||m.d===undefined||d<=m.d+MOOD_D)?m.m:'',mkName=(m,d)=>`${SETN[m?m.s:0]} ${MOOD[mkMood(m,d)]}`;
const Mkt=(()=>{const L={'':'M4 26L14 16 24 24 34 12 44 22 54 10 64 20 74 14',up:'M4 32L16 25 26 28 40 16 50 20 74 5',dn:'M4 5L16 13 26 9 40 21 50 17 74 32',sd:'M4 18L14 10 24 26 36 10 48 26 60 10 74 20'},W0={'':'그날그날 달라요','up':'오르는 날이 많아요','dn':'내리는 날이 많아요','sd':'오르내리며 제자리'},C={'':'var(--sub)',up:'var(--up)',dn:'var(--dn)',sd:'var(--main)'};
let s=0,m='';
function show(){const c=Day.S.mk;s=c?c.s:0;m=mkMood(c,Day.S.d);Day.hold(1);draw()}
function draw(){const S=Day.S,c=S.mk,y=$('body').scrollTop,h=Object.entries(S.pos),ev=h.reduce((a,[i,o])=>a+(Day.P(+i)*(1-FS)-o.avg*(1+FB))*o.q,0),same=s===(c?c.s:0)&&m===mkMood(c,S.d);
 open(`<h2>장 바꾸기</h2><p>지금은 <b>${mkName(c,S.d)}</b>이에요. 고르면 새 차트로 옮겨 가요.</p>
 ${h.length||S.ord.length?`<div class="tip"><b>옮기기 전에 정리해요</b>${h.length?`가진 주식 ${h.length}개는 지금 값에 팔아요. 손익 <span class="${cl(Math.round(ev))}">${pw(ev)}</span>`:''}${h.length&&S.ord.length?'<br>':''}${S.ord.length?`걸어 둔 예약 ${S.ord.length}개는 취소돼요.`:''}</div>`:''}
 <h3>장 분위기</h3><div class="mkm" role="group" aria-label="장 분위기">${Object.keys(MOOD).map(k=>`<button data-m="${k}" aria-pressed="${k===m}"><svg viewBox="0 0 78 37" aria-hidden="true"><path d="${L[k]}" fill="none" stroke="${C[k]}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${MOOD[k]}</b><small>${W0[k]}</small></button>`).join('')}</div>
 <h3>종목</h3><div class="mks" role="group" aria-label="종목">${SETS.map((l,k)=>`<button data-s="${k}" aria-pressed="${k===s}"><b>${SETN[k]}</b><span>${l.map(x=>svg(food(x.art,k===s?'joy':'ok'),'-6 -6 112 112')).join('')}</span><small>${l.map(x=>x.s).join(', ')}</small></button>`).join('')}</div>
 <p class="sub">${S.live?'내 계좌, 월급, 집, 거래 내역은 그대로 이어져요. ':'연습 장은 1억으로 새로 시작해요. '}${m?`${MOOD[m]}이라고 날마다 ${m==='up'?'오르지는':m==='dn'?'내리지는':'잔잔하지는'} 않아요. ${S.live?'분위기는 두 달쯤 이어지다 풀려요.':''}`:''}</p>
 <div id="mft">${c&&S.live?'<button id="mo0">원래 장으로</button>':''}<button id="mgo" class="main">${same?'새 차트로 옮기기':'이 장으로 옮기기'}</button></div>`);$('body').scrollTop=y;
 $('body').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{m=b.dataset.m;draw()});$('body').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{s=+b.dataset.s;draw()});
 const go=(b,x)=>{b.disabled=true;b.textContent='새 차트를 펴는 중';setTimeout(()=>Day.move(x),40)};$('mgo').onclick=e=>go(e.currentTarget,{s,m});if($('mo0'))$('mo0').onclick=e=>go(e.currentTarget,null)}
return{show}})();
