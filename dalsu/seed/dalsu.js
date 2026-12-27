// 달수의 하루(카페와 전세로 사는 우리 집)를 여는 문. 거기서 번 월급은 실시간 계좌로 들어오고, 사는 집은 계좌가 정한다
const Dalsu=window.Dalsu=(()=>{const PK='dalsu-pay-v1',NK='dalsu-note-v1';let fr=null,up=false,ring='',want=false;
const has=()=>{const v=store('seed-live-v1');return!!(v&&v.live&&v.pos)},pend=()=>(store(PK)||{}).n||0;
// 아직 실시간 장을 열지 않았으면 모아 뒀다가 계좌가 생길 때 넣는다
function add(x){x=Math.round(x);if(!Number.isFinite(x)||!x)return;if(has()&&Day.peek()&&Day.pay(x))return;store(PK,{n:pend()+x})}
function flush(){const n=pend();if(n&&has()&&Day.peek()&&Day.pay(n))store(PK,{n:0})}
function info(){if(has()&&Day.peek()){const S=Day.S;return{cash:Math.max(0,Math.floor(S.cash)),net:Math.round(Day.total()),tier:S.home}}const n=A0+pend();return{cash:n,net:n,tier:3}}
const W=()=>fr&&fr.contentWindow;
function open(){want=true;show('life');if(!fr){const p=document.createElement('p');p.id='lw';p.textContent='달수가 앞치마를 매는 중';fr=document.createElement('iframe');fr.title='달수의 하루';fr.src='life.html';$('life').append(p,fr)}else if(up)enter()}
function enter(){const w=$('lw');if(w)w.remove();const r=ring;ring='';W().lifeShow(!!r)}
function ready(){up=true;if(want)enter()}
function exit(){want=false;home()}
function house(){exit();setTimeout(()=>{if(has())Day.peek();House.sheet()},30)}
function back(){try{if(W().goBack()===false&&!want)home()}catch{home()}}
function card(){const n=store(NK),b=$('hL');b.className=ring?'ring':'';b.innerHTML=`${who('ok',ring?'joy':'ok','#cfe9c4',{w:'apron'})}<span><b>${ring?'딸랑! 손님이 왔어요':'달수의 하루'}</b><span>${ring?`${ring} 씨가 기다려요. 주문 받으러 가기`:n?`${n.r} · 월급 ${won(n.w)} · ${n.p.replace('월급 ','')}`:'카페에서 일하고 월급 받아 시드에 보태기'}</span></span><i aria-hidden="true">›</i>`}
function bell(n){ring=n;if(mode==='home')card()}
$('hL').onclick=open;$('lbk').onclick=back;
return{add,flush,info,open,ready,exit,house,card,bell,on:()=>mode==='life',note:x=>store(NK,x)}})();
