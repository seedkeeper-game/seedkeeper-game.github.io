// 매매습관 피드백. 매매 기록만으로 게임이 직접 세고, 센 결과에 맞는 말을 고른다. 서버도 AI도 쓰지 않는다
const Coach=(()=>{const K='seed-coach-v1',MIN=3;let back=0;
const mean=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0,sum=a=>a.reduce((s,x)=>s+x,0),pct=(a,b)=>b?Math.round(a/b*100):0,du=m=>m<1?'1분 안':m<60?Math.round(m)+'분':m<1440?`${(m/60).toFixed(m<600?1:0).replace('.0','')}시간`:`${(m/1440).toFixed(1).replace('.0','')}일`;
const at=(i,a)=>{const G=Math.floor(a/NS);return path(i,G).p[a%NS]};
// 매매 기록을 '사서 다 팔 때까지' 한 묶음으로 잇는다. 기록이 잘려 산 때를 모르는 것은 뺀다
function trips(S){const O={},T=[],B=[];const now=(M.H+S.d)*NS+S.t;for(const x of S.marks){if(!x.q)continue;let o=O[x.i];if(x.b){const h=!o;if(h)o=O[x.i]={i:x.i,a:x.a,q:0,c:0,g:0,mx:0,n:0};const avg=o.q?o.c/o.q:0,t=x.a%NS,a30=x.a-Math.min(30*SUB,Math.max(0,x.a-(M.H-20)*NS)),r30=x.p/at(x.i,a30)-1,sd=M.stocks[x.i].sd*Math.sqrt(30/W.min);
   const e={i:x.i,a:x.a,p:x.p,w:x.p*x.q,h,rb:x.w==='rb',ch:r30>sd*1.8,dn:!h&&x.p<avg*.997,o};e.rev=!e.rb&&T.some(z=>z.g<0&&x.a>=z.b&&x.a-z.b<=10*SUB);B.push(e);o.q+=x.q;o.c+=x.p*x.q;o.mx=Math.max(o.mx,o.c);o.n++}
  else{if(!o)continue;const c=o.q?o.c/o.q:x.v;o.g+=x.g||0;o.q-=x.q;o.c=c*o.q;if(!x.l||o.q<=0){T.push({i:o.i,a:o.a,b:x.a,g:o.g,r:o.g/Math.max(1,o.mx),w:x.w,p:x.p,m:(x.a-o.a)/SUB,src:o});delete O[x.i]}}}
 for(const e of B)e.t=T.find(z=>z.src===e.o);return{T,B,open:Object.keys(O).length,now}}
// 사실 하나: k 이름, t 제목, x 세어 본 결과, s 좋음(1) 고칠 점(-1) 그냥 알기(0), w 얼마나 중요한지, d 해 볼 일
function facts(S){const{T,B,now}=trips(S),F=[],add=(k,t,x,s,w,d='',v=null,u='',lo=1)=>F.push({k,t,x,s,w,d,v,u,lo}),W1=T.filter(x=>x.g>0),L1=T.filter(x=>x.g<0),n=T.length;if(n<MIN)return{F,n,T,B};
 const wr=mean(W1.map(x=>x.r)),lr=mean(L1.map(x=>x.r)),net=sum(T.map(x=>x.g));
 add('win','이기고 진 결과',`다 판 매매 ${n}번 중 ${W1.length}번 벌었어요(${pct(W1.length,n)}%).${W1.length?` 벌 때 평균 ${sg(wr,2)}`:''}${L1.length?`${W1.length?',':''} 잃을 때 평균 ${sg(lr,2)}`:''}. 모두 합쳐 ${pw(net)}이에요.`,net>0?1:W1.length&&L1.length&&wr<-lr?-1:0,60,'벌 때를 잃을 때보다 크게 만들어요. 익절을 절반만 하고 나머지는 손절선을 본전으로 올려 보세요.',pct(W1.length,n),'%',0);
 if(W1.length>1&&L1.length>1){const a=mean(W1.map(x=>x.m)),b=mean(L1.map(x=>x.m)),q=b>a*1.4?-1:a>b*1.2?1:0;add('hold','들고 있는 시간',`번 주식은 평균 ${du(a)}, 잃은 주식은 평균 ${du(b)} 들고 있었어요.`,q,q<0?85:55,'지는 주식을 더 오래 붙잡고 있어요. 살 때 "시간 지나면" 손절 조건을 같이 걸어 보세요.')}
 const M0=B.filter(e=>!e.rb),hot=M0.filter(e=>e.ch),dn=B.filter(e=>e.dn),rv=M0.filter(e=>e.rev);
 if(M0.length>=3){const h=hot.filter(e=>e.t),c=M0.filter(e=>!e.ch&&e.t),q=pct(hot.length,M0.length);add('chase','오른 뒤에 따라 사기',`직접 산 ${M0.length}번 중 ${hot.length}번은 앞선 30분 동안 이미 크게 오른 자리였어요.${h.length>1&&c.length>1?` 따라 산 매매는 평균 ${sg(mean(h.map(e=>e.t.r)),2)}, 나머지는 ${sg(mean(c.map(e=>e.t.r)),2)}였어요.`:''}`,q>=25?-1:hot.length?0:1,q>=25?88:40,'급하게 오르면 지금 사지 말고, 조금 아래 값에 예약매수를 걸어 두고 기다려 보세요.',q,'%')}
 if(L1.length)add('revenge','잃고 나서 바로 다시 사기',rv.length?`잃고 판 지 10분 안에 다시 산 게 ${rv.length}번이에요.${rv.filter(e=>e.t).length?` 그 매매들의 손익을 합치면 ${pw(sum([...new Set(rv.filter(e=>e.t).map(e=>e.t))].map(t=>t.g)))}이에요.`:''}`:`잃고 판 ${L1.length}번 모두, 10분 안에 다시 사지 않았어요.`,rv.length?-1:1,rv.length?80+Math.min(15,rv.length*4):58,'잃고 판 다음에는 10분 동안 차트를 덮어 두세요. 그사이에 놓치는 기회보다 막는 손해가 더 커요.',pct(rv.length,L1.length),'%');
 if(dn.length)add('avgdown','떨어질 때 더 사기',`산 값보다 내려갔을 때 더 산 게 ${dn.length}번이에요.`,-1,82,'내려갈 때 더 사면 틀렸을 때 가장 크게 잃어요. 더 살 거면 산 값 위에서만 사기로 정해 보세요.');
 {const eq=e=>{const m=Math.floor(e.a/SUB)-M.H*W.min;let v=A0;for(const c of S.cv||[]){if(c[0]>m)break;v=c[1]}return Math.max(1,v)},z=B.filter(e=>e.h).map(e=>(e.o.mx||e.w)/eq(e)),a=mean(z),m=Math.max(...z);if(z.length)add('size','한 번에 거는 돈',`한 종목에 평균 내 돈의 ${Math.round(a*100)}%, 많을 때는 ${Math.round(m*100)}%까지 넣었어요.`,m>.6?-1:m<=.35?1:0,m>.6?78:45,'한 종목에 넣는 돈을 내 돈의 4분의 1까지로 묶어 보세요. 원칙 수정에서 "한 번에 살 돈"을 정할 수 있어요.',Math.round(a*100),'%')}
 if(L1.length){const au=L1.filter(x=>x.w==='stop').length,w=L1.reduce((a,x)=>x.r<a.r?x:a);add('cut','손절 지키기',`잃고 판 ${L1.length}번 중 ${au}번은 자동 손절, ${L1.length-au}번은 다른 방법으로 팔았어요. 가장 크게 잃은 건 ${SP[w.i].name} ${sg(w.r,2)}예요.`,w.r<-.05?-1:au>=L1.length*.6?1:0,w.r<-.05?84:57,'가장 크게 잃은 매매 하나를 차트에서 다시 보세요. 어디서 잘랐어야 했는지 한 줄로 적어 두면 좋아요.',+(-w.r*100).toFixed(1),'%')}
 {const al=Object.values(S.pos),no=al.filter(o=>(o.stop==='no'||o.stop===undefined)&&!o.sp&&!(o.xs||[]).some(x=>x.x==='s'));if(al.length)add('naked','지금 가진 주식의 손절선',no.length?`지금 가진 ${al.length}종목 중 ${no.length}종목에 손절선이 없어요.`:`지금 가진 ${al.length}종목 모두 손절선이 있어요.`,no.length?-1:1,no.length?90:52,'내 계좌에서 그 주식의 "수정"을 눌러 손절선부터 정해 두세요.')}
 {const fee=sum(S.marks.map(x=>x.q?Math.floor(x.p*x.q*(x.b?FB:FS)):0)),ds=new Set(S.marks.map(x=>Math.floor(x.a/NS))).size,per=S.marks.length/ds,gross=net+fee;add('fee','수수료와 매매 횟수',`최근 ${S.marks.length}번 사고파는 동안 수수료·세금으로 ${won(fee)}이 나갔어요. 매매한 날에는 하루 평균 ${per<10?per.toFixed(1).replace('.0',''):Math.round(per)}번이에요.${gross>0&&net<0?' 수수료와 세금이 없었다면 번 매매였어요.':''}`,gross>0&&net<0||per>20?-1:per<=8?1:0,gross>0&&net<0?92:per>20?76:42,'하루에 살 횟수를 미리 정해 두세요. 한 번 사고팔 때마다 0.23%씩 뒤에서 출발하는 셈이에요.',+per.toFixed(1),'번')}
 {const e=T.filter(x=>x.w!=='close'&&x.b+60*SUB<=now).map(x=>({x,r:at(x.i,x.b+60*SUB)/x.p-1}));const wn=e.filter(z=>z.x.g>0);if(wn.length>=3){const up=wn.filter(z=>z.r>.002).length,q=pct(up,wn.length);add('early','번 주식을 판 다음',`벌고 판 ${wn.length}번 중 ${up}번은 한 시간 뒤에 더 올라 있었어요. 평균 ${sg(mean(wn.map(z=>z.r)),2)} 움직였어요.`,0,q>=65?62:30,'한꺼번에 다 팔지 말고 절반은 남겨서 "고점 대비" 조건으로 따라가 보세요.')}}
 {const Z=[['새벽(0~6시)',0,6],['아침(6~9시)',6,9],['낮(9~15시 반)',9,15.5],['저녁(15시 반~22시)',15.5,22],['밤(22~24시)',22,24]].map(([t,a,b])=>{const l=T.filter(x=>{const h=x.a%NS/SUB/60;return h>=a&&h<b});return{t,n:l.length,g:sum(l.map(x=>x.g))}}).filter(z=>z.n>=3);if(Z.length>1){Z.sort((x,y)=>y.g-x.g);const a=Z[0],b=Z[Z.length-1];add('time','시간대',`${a.t}에 산 ${a.n}번은 ${pw(a.g)}, ${b.t}에 산 ${b.n}번은 ${pw(b.g)}이에요.`,b.g<0&&a.g>0?-1:0,50,`${b.t}에는 보기만 하고, 사는 건 다른 시간에 해 보세요.`)}}
 {const by={};for(const x of T)(by[x.i]=by[x.i]||[]).push(x.g);const l=Object.entries(by).map(([i,a])=>({i,n:a.length,g:sum(a)})).sort((x,y)=>x.g-y.g);if(l.length>1&&l[0].g<0&&l[0].n>1)add('stock','나와 안 맞는 주식',`${SP[l[0].i].name}에서 ${l[0].n}번 사고팔아 ${pw(l[0].g)}이에요. ${l[l.length-1].g>0?`가장 잘 맞은 건 ${SP[l[l.length-1].i].name} ${pw(l[l.length-1].g)}이에요.`:''}`,0,38,`${SP[l[0].i].name}은 며칠 쉬면서 차트만 지켜보세요.`)}
 if(S.days.length>=2){const h=S.days.filter(x=>x.h).length;add('days','돈과 마음을 지킨 날',`매매한 ${S.days.length}일 중 ${h}일은 돈과 마음을 모두 지켰어요.`,h>=S.days.length*.6?1:h<S.days.length*.3?-1:0,48,'하루에 -2%를 잃으면 그날은 쉬기로 정해 보세요.')}
 if((S.c.loose||0)>0)add('loose','손절선 뒤로 물리기',`오늘 지고 있을 때 손절선을 ${S.c.loose}번 뒤로 물렸어요.`,-1,89,'손절선은 올리기만 하고 내리지 않기로 해요.');
 F.sort((a,b)=>b.w-a.w);return{F,n,T,B}}
// 사실마다 할 말. b: 왜 고쳐야 하나, g: 왜 좋은가, v: 약속 한마디, y: 이 습관이 가장 두드러질 때의 이름과 한 줄
const SAY={
 naked:{b:'손절선이 없으면 팔 자리를 떨어지는 중에 정하게 돼요. 그때는 마음이 가장 약할 때라 거의 늘 늦어요.',g:'나갈 문을 먼저 보고 들어갔어요. 이것 하나로 크게 무너지는 일이 대부분 막혀요.',v:'살 때 손절선부터 정하기',y:['맨몸 돌격형','용감한데, 돌아올 길을 안 정했어요']},
 fee:{b:'자주 사고팔수록 맞혀도 남는 게 줄어요. 야금이만 배부른 매매예요. 정말 자신 있는 자리만 골라도 결과가 달라져요.',g:'꼭 필요할 때만 사고팔았어요. 새는 돈이 적으니 조금만 맞혀도 남아요.',v:'오늘은 다섯 번까지만 사기',y:['부지런한 야금이 밥주형','열심히 움직였는데 야금이가 많이 먹었어요']},
 loose:{b:'손절선을 뒤로 물리는 순간 손절선은 없는 것과 같아져요. 한 번 물리면 다음엔 더 쉽게 물리게 돼요.',v:'손절선은 올리기만 하기',y:['조금만 더 버텨형','정해 둔 선 앞에서 마음이 흔들려요']},
 chase:{b:'급하게 오른 자리는 먼저 산 사람이 팔고 싶은 자리예요. 놓칠까 봐 서두른 마음이 산 값에 그대로 묻어나요.',g:'남들이 급하게 살 때 따라가지 않았어요. 기다리는 힘은 가장 배우기 어려운 습관이에요.',v:'급히 오르면 한 박자 쉬기',y:['불꽃 추격형','오르는 걸 보면 손이 먼저 나가요']},
 revenge:{b:'방금 잃은 돈을 바로 되찾고 싶은 마음이 다음 매수를 서두르게 해요. 이때 산 자리는 원칙이 아니라 기분이 고른 자리예요.',g:'잃은 다음에 한숨 돌리고 들어갔어요. 한 번의 손해가 두 번이 되지 않게 막아 주는 습관이에요.',v:'잃고 나면 10분 쉬기',y:['욱하는 되찾기형','잃고 나면 마음이 급해져요']},
 hold:{b:'오른 주식은 빨리 팔고 내린 주식은 오래 붙잡고 있어요. 누구나 그렇지만, 작게 벌고 크게 잃는 가장 흔한 길이에요.',g:'되는 주식은 기다려 주고 안 되는 주식은 빨리 놓았어요. 많은 사람이 거꾸로 하는 걸 잘하고 있어요.',v:'안 되는 주식은 빨리 놓기',y:['미련 가득형','안 되는 주식과 헤어지기를 어려워해요']},
 cut:{b:'한 번의 큰 손해가 여러 번 번 걸 지워요. 손절선보다 훨씬 아래에서 팔렸다면, 자르는 걸 미뤘거나 처음부터 선이 멀었던 거예요.',g:'정해 둔 선에서 망설이지 않고 잘랐어요. 이 습관이 시드를 지켜 줘요.',v:'선에 닿으면 바로 자르기',y:['한 방에 크게 다치는 형','대체로 괜찮다가 한 번에 많이 잃어요']},
 avgdown:{b:'떨어질 때 더 사면 산 값은 낮아지지만, 틀렸을 때 잃는 돈은 더 커져요. 작게 끝날 손해를 스스로 키우게 돼요.',v:'물린 주식은 더 사지 않기',y:['물타기 수집형','떨어지면 더 담고 싶어져요']},
 size:{b:'한 종목에 많이 걸면 조금만 내려도 마음이 흔들려서 원칙을 못 지켜요. 작게 사면 같은 차트도 편하게 보여요.',g:'한 번에 크게 걸지 않았어요. 몇 번 틀려도 다시 할 수 있는 크기예요.',v:'한 종목은 4분의 1까지만',y:['몰빵 승부형','한 번에 거는 돈이 커서 마음이 바빠요']},
 win:{b:'벌 때보다 잃을 때가 커서, 반을 맞혀도 돈이 줄어요. 맞히는 횟수보다 벌 때와 잃을 때의 크기를 바꾸는 게 빨라요.',g:'잃은 것보다 번 것이 많아요. 지금 하던 방식을 바꾸지 말고, 거는 돈도 그대로 두세요.',v:'작게 잃고 크게 벌기',y:['작게 벌고 크게 잃는 형','맞혀도 남는 게 적어요']},
 time:{b:'같은 사람이 같은 원칙으로 해도 시간에 따라 집중하는 힘이 달라요. 잘 안 되는 시간에는 쉬는 것도 실력이에요.',v:'안 맞는 시간엔 보기만 하기',y:['시간 타는 형','시간대에 따라 다른 사람이 돼요']},
 days:{b:'무너지는 날이 이어지고 있어요. 그런 날은 매매를 잘하는 것보다 일찍 그만두는 게 더 중요해요.',g:'돈과 마음을 함께 지킨 날이 많아요. 오래 하는 사람은 다 이렇게 해요.',v:'-2%면 그날은 끝내기',y:['끝을 못 정하는 형','안 되는 날에도 계속하게 돼요']}};
// 두 습관이 같이 있을 때만 하는 말. 앞의 것부터 본다
const LINK=[['revenge','fee','잃고 바로 다시 사는 습관이 매매 횟수를 늘리고, 늘어난 수수료가 손해를 더 키우고 있어요. 쉬는 습관 하나로 둘 다 줄일 수 있어요.'],['revenge','size','마음이 급할 때 크게 걸고 있어요. 가장 위험한 두 가지가 겹친 거라, 잃은 다음 한 번은 평소의 절반만 사 보세요.'],['chase','revenge','오르면 따라 사고, 잃으면 바로 다시 사요. 둘 다 "지금 아니면 안 돼"라는 마음에서 나와요. 기회는 내일도 있어요.'],['chase','hold','비싼 자리에서 사고, 내려오면 오래 버티고 있어요. 사는 자리만 바꿔도 버틸 일이 줄어들어요.'],['avgdown','size','떨어질 때 더 사다 보니 한 종목에 거는 돈이 커졌어요. 처음부터 살 돈을 정해 두면 둘 다 풀려요.'],['avgdown','cut','떨어질 때 더 산 다음에 크게 잃었어요. 더 사는 대신 잘랐다면 작게 끝났을 거예요.'],['hold','cut','안 되는 주식을 오래 붙잡다가 크게 잃었어요. 시간으로 자르는 손절을 하나 걸어 두면 도움이 돼요.'],['naked','cut','손절선 없이 산 주식이 있고, 크게 잃은 적도 있어요. 둘은 같은 문제예요. 선부터 정하면 돼요.'],['chase','fee','급하게 따라 사고 급하게 파는 일이 잦아서 수수료가 많이 나갔어요. 예약매수를 쓰면 횟수도 줄고 산 값도 좋아져요.'],['size','win','크게 걸었을 때 잃는 폭도 커졌어요. 거는 돈을 줄이면 같은 실력으로도 덜 잃어요.']];
const few0=n=>n<10?`아직 다 판 매매가 ${n}번뿐이라 단정하기는 일러요. 참고로만 봐요.`:'';
// 센 사실에서 할 말을 고른다. 고칠 것은 급한 것부터 셋, 칭찬도 셋까지
function talk(R){const has=k=>R.F.find(f=>f.k===k),bad=R.F.filter(f=>f.s<0&&SAY[f.k]&&SAY[f.k].b).slice(0,3),good=R.F.filter(f=>f.s>0&&SAY[f.k]&&SAY[f.k].g).slice(0,3),top=bad[0],lk=LINK.find(([a,b])=>[a,b].every(k=>{const f=has(k);return f&&f.s<0})),net=has('win');
 const type=top?SAY[top.k].y:good.length>=3?['차분한 지킴이형','원칙대로 천천히, 시드를 잘 지키고 있어요']:['아직 색깔을 찾는 중','눈에 띄게 나쁜 습관은 없어요'];
 const won0=R.T.reduce((a,x)=>a+x.g,0),note=top&&won0>0?'지금은 벌고 있지만, 이 습관은 언젠가 번 돈을 가져가요. 잘될 때 고치는 게 가장 쉬워요.':!top&&won0<0?'돈은 조금 줄었지만 행동은 좋았어요. 결과는 운도 섞이니, 하던 대로 이어 가요.':'';
 return{type,bad,good,link:lk?lk[2]:'',note,vow:top?SAY[top.k].v:'하던 대로 천천히'}}
// 지난번과 견주기. 다섯 번 넘게 더 사고판 다음에 열면 그때의 숫자를 새로 적어 둔다
function snap(S,R){let o=store(K);if(!o||!Array.isArray(o.sn)||o.b!==S.born)o={b:S.born,sn:[]};const now=Day.nowK(),n=S.wl?S.wl[1]:R.n,L=o.sn,l=L[L.length-1];let pv=l;if(!l||n-l.n>=5){const m={};for(const f of R.F)if(f.v!==null)m[f.k]=f.v;L.push({g:now.g,n,m});if(L.length>30)L.shift();store(K,o)}else if(L.length>1)pv=L[L.length-2];else pv=null;return pv}
const diff=(f,p)=>{if(!p||f.v===null||!p.m||!Number.isFinite(p.m[f.k]))return'';const a=p.m[f.k],b=f.v,d=b-a;if(Math.abs(d)<Math.max(1,Math.abs(a)*.1))return'';const ok=f.lo?d<0:d>0;return`<p class="cdf ${ok?'ok':''}">${ok?'나아졌어요':'조금 나빠졌어요'}: ${mdOf(p.g)} ${a}${f.u} → 지금 ${b}${f.u}</p>`};
const card=(f,x,d,c,e='')=>`<div class="cf ${c}"><b>${f.t}</b>${x?`<p>${x}</p><small>${f.x}</small>`:`<p>${f.x}</p>`}${e}${d?`<p class="cdo"><i>해 보기</i>${d}</p>`:''}</div>`;
function show(from){if(from!==undefined)back=from;const S=Day.S;if(!S||!S.live)return;const R=facts(S);let h='<h2>매매습관 피드백</h2>',vow='';
 if(R.n<MIN)h+=`<div class="tip"><b>조금 더 해 보고 만나요</b>사서 다 판 매매가 ${MIN}번은 있어야 습관이 보여요. 지금은 ${R.n}번이에요.</div>`;
 else{const T=talk(R),pv=snap(S,R),rest=R.F.filter(f=>!T.bad.includes(f)&&!T.good.includes(f));vow=T.vow;
  h+=`<div class="cq">${who('sloth',T.bad.length>1?'nerv':'ok')}<div><small>나의 매매 습관은</small><p>${T.type[0]}</p><span>${T.type[1]}.</span></div></div>${few0(R.n)?`<p class="sub">${few0(R.n)}</p>`:''}${T.note?`<p>${T.note}</p>`:''}
  ${T.bad.length?`<h3>${T.bad.length>1?'고쳐 볼 습관, 급한 것부터':'고쳐 볼 습관'}</h3>${T.bad.map(f=>card(f,SAY[f.k].b,f.d,'bad',diff(f,pv))).join('')}`:''}
  ${T.link?`<h3>이어서 보면</h3><p>${T.link}</p>`:''}
  ${T.good.length?`<h3>잘하고 있는 습관</h3>${T.good.map(f=>card(f,SAY[f.k].g,'','good',diff(f,pv))).join('')}`:''}
  <div class="cv"><span>나와의 약속</span><b>“${T.vow}”</b><button id="cvw"${S.plan.memo===T.vow?' disabled':''}>${S.plan.memo===T.vow?'내 한마디로 정했어요':'나에게 한마디로 정하기'}</button></div>
  ${rest.length?`<h3>그 밖에 세어 본 것</h3>${rest.map(f=>card(f,'','','',diff(f,pv))).join('')}`:''}`}
 h+=`<p class="sub">최근 사고판 기록(많으면 240건)을 게임이 직접 세어 정해 둔 기준으로 말해 줘요. 기록은 폰 밖으로 나가지 않아요. 게임 속 가상 매매 이야기이고, 실제 투자 조언이 아니에요.</p><button id="lbk2">${back?'내 계좌로 돌아가기':'돌아가기'}</button>`;open(h);
 $('lbk2').onclick=()=>back?Day.acct():Day.result();if($('cvw'))$('cvw').onclick=()=>{S.plan.memo=vow;Day.keepPlan();const b=$('cvw');b.disabled=true;b.textContent='내 한마디로 정했어요'}}
return{show,facts,trips,talk,SAY,LINK}})();
