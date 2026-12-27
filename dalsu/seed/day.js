// 단타 모드. 실시간 장(live)과 하루를 4분에 압축한 연습 장, 두 가지를 같은 규칙으로 돌린다
const Day=(()=>{
const KF='seed-day-v1',KL='seed-live-v1',V={z:1,n:48,off:0,cross:-1,L:null};
let S=null,run=false,acc=0,last=0,news=[],pct=.25,lock=0,lp=0,drawT=0,cells=[],sub=0,quiet=false,timer=0,clock=()=>Date.now();
const nowK=()=>{const x=clock()+324e5,dn=Math.floor(x/DAY),s=Math.floor((x-dn*DAY)/1000);return{dn,s,t:Math.floor(s/10),g:WL.g(dn)}};
const g=()=>M.H+S.d,P=(i,t)=>{const q=path(i,g()).p;if(t!==undefined)return q[t];const a=q[S.t];if(!sub||S.t>=NS)return a;const b=q[S.t+1];return a===b?a:h32(i,S.t,sub,S.d)%1000/1000<sub/10?b:a};
const pv=i=>M.stocks[i].all[g()-1][3],total=()=>S.cash+Object.entries(S.pos).reduce((a,[i,o])=>a+o.q*P(+i),0)-(S.debt||0),ret=(T=total())=>(T-S.start)/Math.max(S.start,1e7),feel=x=>{S.mind=Math.max(0,Math.min(100,S.mind+x))};
// 움직임이 있는 날만 골라 연습 장을 연다
const pool=()=>memo('pool',()=>{const o=[];for(let d=60;d<119;d++)if(M.stocks.some((s,i)=>{const c=s.all[M.H+d];return(c[1]-c[2])/c[0]>.042||evt(i,d)}))o.push(d);return o}),nextDay=d=>pool().find(x=>x>d);
const bePx=o=>o.avg*(1+FB)/(1-FS),stopPx=o=>!o.stop||o.stop==='no'||o.stop==='ma'?0:o.stop==='be'?bePx(o):o.stop==='px'||o.stop==='lo'?o.sp:o.avg*(1-o.stop/100),tgtPx=o=>o.tgt?(o.tgt.px||o.avg*(1+o.tgt.k/100)):0;
function prevHigh(i){const p=P(i),q=path(i,g()).p,A=M.stocks[i].all,G=g();let h=0;for(let k=0;k<=S.t;k++)if(q[k]>h)h=q[k];const c=[[h,'오늘 고점']];for(const[n,t]of[[1,'어제 고점'],[5,'5일 고점'],[20,'20일 고점'],[60,'60일 고점']]){let m=0;for(let k=1;k<=n;k++)m=Math.max(m,A[G-k][1]);c.push([m,t])}
 return c.filter(x=>x[0]>=p*1.004).sort((a,b)=>a[0]-b[0])[0]||null}
// 원칙을 주식에 건다. 따로 정한 원칙(o.pl)이 있으면 그쪽을 따른다. o.tk는 익절을 어떤 원칙으로 걸었는지
// 최근 n일 최저가 한 호가 아래. 오늘은 지금까지의 저점만 본다
const lowOf=(i,n,now)=>{const A=M.stocks[i].all,G=g();let m=1/0;for(let k=1;k<=n;k++)m=Math.min(m,A[G-k][2]);if(now){const q=path(i,G).p;for(let k=0;k<=S.t;k++)if(q[k]<m)m=q[k]}return m-tick(m)};
function setStop(o,r,i){o.stop=r.stop;o.b5=0;delete o.ln;delete o.ld;if(r.stop==='lo'){o.ln=r.ln||10;o.ld=S.d}delete o.ml;delete o.mb;delete o.sp;if(r.stop==='ma'){if(r.ml)o.ml=r.ml;if(r.mb)o.mb=r.mb}if(r.stop==='px')o.sp=r.sp;if(r.stop==='lo')o.sp=lowOf(i,o.ln,1)}
const setX=(o,r)=>{if(r.xs&&r.xs.length)o.xs=r.xs;else delete o.xs;delete o.xr},naked=o=>o.stop==='no'&&!(o.xs||[]).some(c=>c.x==='s');
const tgtOf=(i,r)=>{if(r.tgt==='no')return null;if(r.tgt==='prev'){const h=prevHigh(i);return h?{px:h[0],nm:h[1],half:r.half}:null}return r.tgt==='px'?{px:r.tp,half:r.half}:{k:+r.tgt,half:r.half}};
function setTgt(i,o,r){o.tgt=tgtOf(i,r);o.tk=[r.tgt,r.half?1:0,r.tgt==='px'?r.tp:0];if(r.bm&&r.half)o.bm=1;else delete o.bm}
function plan(i,o){const r=o.pl||S.plan,had=o.q>0&&o.tk;setStop(o,r,i);setTgt(i,o,r);setX(o,r);if(had&&o.tgt&&tgtPx(o)<=P(i))o.tgt=null}
const ruleOf=o=>{const b=o.pl||S.plan,k=o.tk||[b.tgt,b.half,b.tp];return{stop:o.stop,ml:o.ml,mb:o.mb,sp:o.sp,tgt:k[0],half:!!k[1],tp:k[2],xs:o.xs,sn:b.sn,tn:b.tn,ln:o.ln,bm:o.bm}},sKey=r=>r.stop==='ma'?`ma${r.ml||20}/${r.mb||6}`:r.stop==='px'?'px'+r.sp:r.stop==='lo'?'lo'+(r.ln||10):r.stop,tKey=r=>r.tgt+(r.tgt==='no'?'':r.half?1:0)+(r.tgt==='px'?r.tp:'')+(r.bm&&r.half&&r.tgt!=='no'?'b':'');
// 아직 안 산 주식에 미리 적어 둔 손절가와 익절가. 사는 순간 그 주식의 원칙이 된다
const preOf=i=>S.pre&&S.pre[i]||null,preBad=(r,p)=>r.sp>=p||r.tp<=p;
const planText=()=>RL.a(S.plan),room=()=>Math.min(S.cash*pct,S.plan.cap||1e18);
// 지금 사면 손절선과 익절선까지의 거리. 손익비 = 벌 거리 ÷ 잃을 거리 (공부방 계산기와 같게 수수료는 빼고 잰다). 사는 순간 원칙이 새로 걸리므로 plan()과 같은 값을 미리 본다
let RK='',RV=null;
function rrOf(i){const o=S.pos[i],p=P(i),a=p+tick(p),q=Math.floor(room()/(a*(1+FB))),r=o?o.pl||S.plan:preOf(i)||S.plan,k=[i,p,q,o?o.q+'/'+o.avg:'',sKey(r),tKey(r),g(),S.t].join();if(k===RK)return RV;RK=k;
 const avg=o&&q>0?(o.avg*o.q+a*q)/(o.q+q):a,z={avg,stop:r.stop,sp:r.stop==='lo'?lowOf(i,r.ln||10,1):r.sp,tgt:tgtOf(i,r)};const s=stopPx(z),t=tgtPx(z);
 if(r.stop==='ma')RV={m:'손절선이 계속 움직여요',c:''};else if(!s)RV={m:(r.xs||[]).some(c=>c.x==='s')?'조건으로만 손절해요':'손절선이 없어요',c:'bad'};else if(!t)RV=r.tgt==='no'?{m:'익절선이 없어요',c:''}:{m:'위에 고점이 없어 익절선이 안 걸려요',c:''};else if(t<=a)RV={m:'익절가가 이미 지금 값 아래예요',c:'bad'};else if(s>=a)RV={m:'손절선이 이미 지금 값 위예요',c:'bad'};
 else{const x=(t-a)/(a-s),n=x>=10?'10+':x<1?x.toFixed(2):(Math.floor(x*10+1e-9)/10).toFixed(1),net=t*(1-FS)-a*(1+FB);RV={x,n,c:x<1?'bad':x<2?'mid':'good',m:net<=0?'익절해도 수수료 빼면 손해예요':x<1?'벌 폭이 더 작아요':x<2?'벌 폭이 2배가 안 돼요':'벌 폭이 2배가 넘어요'}}
 return RV}
const rrHtml=v=>v.m?`${v.x===undefined?'':`<b>손익비 ${v.n} : 1</b>`}<span>${v.m}</span><i>가격 적기 ›</i>`:'';
// 가진 주식 한 줄에 적는 원칙
const lineOf=o=>{const s=stopPx(o),t=tgtPx(o),k=ruleOf(o);return`손절 ${s?num(Math.round(s)):RL.s(k)} · 익절 ${t?num(Math.round(t))+(o.tgt.half?' 절반':''):k.tgt==='no'?'안 함':o.hit?'절반은 이미 팔림':'안 걸림 (위에 고점이 없었음)'}`};
// ── 무대 ──
const offDay=()=>S.live&&(W.wd(g())>4||['1/1','12/25','3/1','5/5','6/6','8/15','10/3','10/9'].includes(mdOf(g()))),minNow=()=>S.live?nowK().s/60:540+S.t/SUB,place=()=>placeAt(minNow(),offDay()),xm=()=>{if(!S.live)return false;const d=WL.dt(g());return d.getUTCMonth()===11&&d.getUTCDate()>17&&d.getUTCDate()<27};
const NAME={parrot:'카더라',mole:'두더지 반장님',hog:'고슴도치 대리님',sloth:'느릿 선배',alpaca:'알파카 부장님',coon:'야금이'};
// ── 한마디 ── 차트 화면에는 그림을 두지 않는다. 달수와 이웃의 말은 차트 아래쪽에 잠깐 떴다가 사라진다
let tT=0;function toast(t,who,hot,ms){for(const e of[$('tst'),$('btst')]){e.textContent=t;if(who){const b=document.createElement('b');b.textContent=who;e.prepend(b)}e.className='tst on'+(hot?' hot':'')}clearTimeout(tT);tT=setTimeout(hush,ms||1900+t.length*80)}
const hush=()=>{for(const e of[$('tst'),$('btst')])e.classList.remove('on')};
function say(t,m,pr=1,who='d',hot){if(quiet)return false;const n=performance.now();if(n<lock&&pr<lp)return false;if(who==='d')S.md=m||S.md;lock=n+1700+t.length*75;lp=pr;toast(t,NAME[who],hot,hot?9000:0);return true}
function pop(t){const e=$('pop');e.textContent=t;e.classList.remove('go');void e.offsetWidth;e.classList.add('go')}
// 일지에 그려질 달수의 기분
function idle(){if(performance.now()<lock)return;const op=Object.entries(S.pos);let m='down';if(op.length){const r=op.reduce((a,[i,o])=>a+(P(+i)-o.avg)*o.q,0)/op.reduce((a,[i,o])=>a+o.avg*o.q,0);m=r>.02?'star':r>.006?'grin':r<-.025?'dead':r<-.012?'cry':r<-.005?'nerv':'down'}S.md=m}
function eat(f){S.fee+=f;S.fa=(S.fa||0)+f;if(!quiet)pop(`수수료 -${num(f)}원`)}
const rec=()=>{const a=S.d*W.min+Math.floor(S.t/SUB),v=Math.round(total());S.cv=S.cv||[];const l=S.cv[S.cv.length-1];if(l&&l[0]===a)l[1]=v;else S.cv.push([a,v]);if(S.cv.length>520)S.cv=S.cv.filter((x,k)=>k%2===0||k>320)};
// ── 매매 ──
// 수수료 장부. 거래 기록은 240건까지만 남으니, 종목별·이유별 합계는 따로 적어 둔다. ft: {종목:[산 번수,산 수수료,판 번수,판 수수료]}, fw: {이유:[번수,금액]}
const feeOf=x=>x.q?Math.floor(x.p*x.q*(x.b?FB:FS)):0;
function ate(i,b,f,w){if(!S.live)return;const put=(i,b,f,w)=>{const a=S.ft[i]=S.ft[i]||[0,0,0,0],k=b?(w==='rb'?'rb':'b'):w,o=S.fw[k]=S.fw[k]||[0,0];a[b?0:2]++;a[b?1:3]+=f;o[0]++;o[1]+=f};if(!S.ft){S.ft={};S.fw={};for(const x of S.marks.slice(0,-1))put(x.i,x.b,feeOf(x),x.w)}put(i,b,f,w)}
// 실제로 사는 부분. 지금 사기와 예약매수가 함께 쓴다
function take(i,q,a,slip,w){const t=S.t,f=Math.floor(a*q*FB),nw=!S.pos[i],o=S.pos[i]||(S.pos[i]={q:0,avg:0,fees:0,rz:0,t0:t,cost:0,hi:a,lo:a,b5:0});if(nw){const r=preOf(i);if(r){if(!preBad(r,a))o.pl=r;delete S.pre[i]}}S.cash-=a*q+f;S.slip+=slip*q;S.n++;o.avg=(o.avg*o.q+a*q)/(o.q+q);o.q+=q;o.fees+=f;o.cost=Math.max(o.cost,o.avg*o.q);plan(i,o);o.stop0=o.stop;S.marks.push({i,a:g()*NS+t,p:a,b:1,q,w});ate(i,1,f,w);if(S.marks.length>240)S.marks.shift();eat(f);return{o,nw}}
function buy(i){if(S.done||S.off)return;const t=S.t,p=P(i),a=p+tick(p),q=Math.floor(room()/(a*(1+FB))),me=S.plan.memo;if(q<1){say(S.cash*pct>=a*(1+FB)?'정해 둔 금액보다 한 주가 비싸다. 원칙대로 안 산다.':'살 돈이 없다. 지갑이 가볍다.','sad',3);return}
 {const r=!S.pos[i]&&preOf(i);if(r&&preBad(r,p)){say(r.sp>=p?'적어 둔 손절가가 지금 값보다 높다. 다시 적고 사자.':'지금 값이 적어 둔 익절가를 넘었다. 다시 적고 사자.','nerv',4);return}}
 const rr=rrOf(i),{o,nw}=take(i,q,a,a-p);
 const r5=p/P(i,Math.max(0,t-5*SUB))-1,ch=r5>M.stocks[i].sd*4.6*Math.sqrt(5/W.min),rev=S.ll[i]!==undefined&&t-S.ll[i]<6*SUB&&nw;
 if(rev){S.c.rev++;feel(-6);say(me?`욱해서 샀다. 적어 둔 말이 보인다. “${me}”`:'방금 욱해서 산 거 아니지? ...맞다.','mad',4)}else if(ch){S.c.chase++;feel(-3);say(me?`따라 샀다. 적어 둔 말이 보인다. “${me}”`:'방금 산 데가 꼭대기면 어쩌지.','wow',4)}else if(naked(o)){S.c.nostop++;feel(-2);say('손절선도 없이 샀다. 맨몸이다.','nerv',4)}else if(rr.x<1)say(`손익비 ${rr.n} : 1에 샀다. 맞아도 조금 벌고, 틀리면 더 크게 잃는다.`,'nerv',4);else say(nw?`${eul(SP[i].name)} 샀다. 도망갈 곳도 정해 뒀다.`:'조금 더 담았다.','ok',3);
 if(S.n>16)feel(-1.5);rec();save();paint(true)}
let WC='';// 어떤 조건으로 팔렸는지
function sell(i,q,p,why){const o=S.pos[i];if(!o||S.done)return;q=Math.min(q,o.q);if(q<1)return;const f=Math.floor(p*q*FS),gn=(p-o.avg)*q-f;S.cash+=p*q-f;o.q-=q;o.rz+=gn;S.n++;const bf=o.avg*q*FB,mk={i,a:g()*NS+S.t,p,b:0,q,g:Math.round(gn-bf),w:why,v:o.avg,l:o.q};if(WC)mk.c=WC;S.marks.push(mk);ate(i,0,f,why);if(S.marks.length>240)S.marks.shift();eat(f);let net=gn,ended=!o.q;if(quiet)(S.away=S.away||[]).push({i,why,c:mk.c,g:mk.g,d:S.d,t:S.t,p,q,l:o.q});else if(why!=='손'&&why!=='close')auto(mk);
 if(ended){S.ord=(S.ord||[]).filter(x=>x.b||x.i!==i);net=o.rz-o.fees;S.wl=S.wl||[0,0];S.wl[1]++;if(net>0)S.wl[0]++;const r=net/o.cost;S.trips.push({i,t0:o.t0,t1:S.t,cost:o.cost,g:net,r,why,avg:o.avg,out:p,stop:o.stop0,lo:o.lo/o.avg-1,hi:o.hi/o.avg-1});delete S.pos[i];if(net<0)S.ll[i]=S.t}
 if(WC){feel(why==='stop'?2:3);say(`조건이 맞아서 ${SP[i].s} ${num(q)}주를 팔았다. ${WC}. ${pw(mk.g)}.`,mk.g>0?'joy':'nerv',5,'d',1)}else if(why==='stop'){feel(2);say(`계획대로 잘랐다. ${won(net)}. 손가락만 베였다.`,'nerv',5,'d',1)}else if(why==='tgt'){feel(3);say(ended?`익절. ${pw(net)}. 욕심은 접어 둔다.`:`걸어 둔 익절이 절반을 팔았다. ${pw(mk.g)}. 나머지는 구경.`,'star',5,'d',1)}
 else if(why==='rs'){feel(2);say(`예약매도 체결! ${SP[i].s} ${num(q)}주, ${pw(net)}.`,net>0?'joy':'nerv',5,'d',1)}
 else if(why!=='close'){const r=p/o.avg-1;if(net>0){feel(1.5);say(`${pw(net)}. 내 손으로 챙겼다.`,'joy',4)}else if(r<-.03){feel(-5);say(`${won(net)}. 너무 오래 버텼다.`,'dead',4)}else if(p>o.avg)say(`올라서 팔았는데 ${won(net)}. 야금이가 다 먹었다.`,'cry',4);else say(`${won(net)}. 작게 잃고 나왔다.`,'ok',4)}rec();
 if(S.n>16)feel(-1.5);if(!quiet){save();if(why!=='close')paint(true)}}
// 예약매수·예약매도: 걸어 둔 값에 닿았는지 본다
function orders(){for(const x of S.ord.slice()){const p=P(x.i,S.t);if(x.up?p<x.p:p>x.p)continue;S.ord=S.ord.filter(y=>y!==x);
  if(!x.b){const h=S.pos[x.i];if(h)sell(x.i,Math.min(x.q,h.q),x.up?x.p:p,'rs');continue}
  const a=x.up?p+tick(p):x.p,q=Math.min(x.q,Math.floor(S.cash/(a*(1+FB))));if(q<1){if(quiet)(S.away=S.away||[]).push({i:x.i,why:'no',d:S.d,t:S.t,p:x.p});else say(`${SP[x.i].s} 예약매수 값에 닿았는데 현금이 없다.`,'sad',5);continue}
  take(x.i,q,a,x.up?a-p:0,'rb');if(quiet)(S.away=S.away||[]).push({i:x.i,why:'rb',d:S.d,t:S.t,p:a,q});else{feel(1);rec();auto(S.marks[S.marks.length-1]);say(`예약매수 체결! ${SP[x.i].s} ${num(q)}주를 ${num(a)}원에 샀다.`,'ok',5,'d',1);save();paint(true)}}}
const atMA=(i,n)=>avgAt(bars(i,S.tf,g(),S.t),n);
function rsv(side,i=S.sel){if(!S||S.done)return;const w=run;if(!S.live)stop();const q=path(i,g()).p;let h=0,l=1e15;for(let k=0;k<=S.t;k++){if(q[k]>h)h=q[k];if(q[k]<l)l=q[k]}const ph=prevHigh(i);
 Rsv.show(()=>{const o=S.pos[i];return{i,p:P(i),at:k=>P(k),cash:S.cash,cap:S.plan.cap,have:o?o.q:0,avg:o?o.avg:0,rule:planText(),list:S.ord,foot:S.live?'화면을 닫아도 예약은 살아 있어요. 닿으면 저절로 체결되고, 다시 들어왔을 때 알려 줘요.':'연습 장이 끝나면 남은 예약은 사라져요.',
  refs:[['오늘 저점',l],[(typeof S.tf==='number'?S.tf+'분 ':{d:'일봉 ',w:'주봉 ',m:'월봉 '}[S.tf])+'20선',atMA(i,20)],['오늘 고점',h],...(ph&&ph[0]>h?[[ph[1],ph[0]]]:[]),...(o?[['본전',bePx(o)]]:[])],
  add:x=>{S.ord.push(x);save();lock=0;say(Rsv.word(x,num(x.q)).replace('해요','한다').replace('사요','산다').replace('팔아요','판다')+'. 이제 기다린다.','ok',4);paint(true)},del:id=>{S.ord=S.ord.filter(x=>x.id!==id);save();paint(true)}}},side);if(w)resume=true}
// 손절·익절 예약 확인
// 마지막으로 끝난 봉까지의 봉들. 봉이 새로 끝날 때만 다시 센다. T는 그 봉이 끝난 칸(오늘 시작이 0)
let LB={};function lastBars(i,f){const G=g(),T=f==='d'?(S.t>=NS?NS:0):Math.floor(S.t/(f*SUB))*f*SUB,k=[S.seed,G,T].join(),a=i+'|'+f;if(LB[a]&&LB[a].k===k)return LB[a].v;const v={b:T?bars(i,f,G,T):bars(i,f,G-1,NS),T};LB[a]={k,v};return v}
// 기본 선을 본 다음 더한 조건을 하나씩 본다. 절반만 파는 조건은 한 종목에 한 번만
function guard(i){guard0(i);const o=S.pos[i];if(!o||!o.xs)return;const p=P(i,S.t),e={p,q:S.t>1?P(i,S.t-1):null,t:S.t,day:S.t>=NS,avg:o.avg,be:bePx(o),hi:o.hi,el:(S.t-o.t0)/SUB,low:n=>lowOf(i,n)+tick(lowOf(i,n)),bars:f=>bars(i,f,g(),S.t),t0:o.t0,last:f=>lastBars(i,f)};if(o.xs.some(CD0.multi))e.arm=o.xr=o.xr||{};
 for(const c of o.xs){const k=CD0.full(c);if(o.xd&&o.xd[k]||!CD0.hit(c,e))continue;const q=c.h&&o.q>1?Math.ceil(o.q/2):o.q;(o.xd=o.xd||{})[k]=1;WC=CD0.name(c);sell(i,q,p,c.x==='s'?'stop':'tgt');WC='';if(!S.pos[i])return}}
function guard0(i){const o=S.pos[i];if(!o)return;const p=P(i,S.t);if(p>o.hi)o.hi=p;if(p<o.lo)o.lo=p;
 if(o.tgt){const T=tgtPx(o);if(p>=T){const q=o.tgt.half&&o.q>1?Math.ceil(o.q/2):o.q,x=Math.min(p,Math.ceil(T/tick(T))*tick(T));o.tgt=null;o.hit=1;sell(i,q,x,'tgt');if(o.bm&&S.pos[i]){o.stop='be';o.b5=0}return}}
 if(o.stop==='lo'&&o.ld!==S.d){o.ld=S.d;o.sp=Math.max(o.sp,lowOf(i,o.ln||10))}
 const sp=stopPx(o);if(sp&&p<=sp){sell(i,o.q,p,'stop');return}
 if(o.stop==='ma'&&S.t%(5*SUB)===0&&S.t-o.t0>=SUB){const b=bars(i,5,g(),S.t),m=avgAt(b,o.ml||20);o.b5=b[b.length-1][3]<m?o.b5+1:0;if(o.b5>=(o.mb||6))sell(i,o.q,p,'stop')}}
function minute(){const m=S.t/SUB,T=total(),lv=S.live;if(m%(lv?15:5)===0)rec();S.pk=Math.max(S.pk,T);S.dd=Math.min(S.dd,(T-S.pk)/Math.max(S.pk,1e7));
 for(const n of news)if(n.t===S.t&&n.t>0){if(!quiet){const r=moved0(n);if(Math.abs(r)>.01){say(`${iga(SP[n.i].name)} ${n.k}분 만에 ${sg(r)}!`,r>0?'wow':'nerv',6)}}}
 if(S.par&&S.t>=S.par.t+15*SUB){const q=S.par,r=P(q.i,S.t)/q.p-1;S.ph[1]++;if(r>.0025)S.ph[0]++;S.par=null}
 if(!quiet&&!S.par&&m-S.lt>=22&&m>4&&m<W.min-18){let b=null,bk=0;for(let i=0;i<6;i++){const o=S.pos[i],p=P(i,S.t);if(o){const r=p/o.avg-1;if(r>.012){b={i,x:`${SP[i].s} ${sg(r)}! 더 간다 카더라. 팔지 마!`};bk=99}else if(r<-.009){b={i,x:`${SP[i].s} 곧 반등한다 카더라. 버텨!`};bk=99}}else{const r=p/P(i,S.t-Math.min(S.t,10*SUB))-1,k=r/(M.stocks[i].sd*Math.sqrt(10/W.min));if(k>3.2&&k>bk){bk=k;b={i,x:`${SP[i].s} 10분에 ${sg(r)}! 안 타면 늦는다 카더라!`}}}}
  if(b&&say(b.x,null,3,'parrot','wow')){S.par={i:b.i,p:P(b.i,S.t),t:S.t};S.lt=m}}
 if(m%(lv?60:10)===0){const r=ret(T);if(r<-.02)feel(-3);else if(r<-.01)feel(-1);else if(S.mind<80)feel(lv?1:.6);if(Object.values(S.pos).some(naked))feel(-.8)}
 if(quiet)return;if(lv||m%5===0)save();if(lv||m%3===0)paintTabs($('tfs'),S.sel,g(),S.t)}
const moved0=n=>P(n.i,n.t)/P(n.i,n.t-n.k*SUB)-1;
// 저절로 체결된 일은 놓치기 쉬우니, 계좌를 열어 볼 때까지 '내 계좌'에 점을 찍어 둔다
const AU={stop:'자동 손절',tgt:'자동 익절',rs:'예약매도',rb:'예약매수'};
const auto=m=>{S.dot=1;$('ac').classList.add('new')};
// 왜 움직였는지는 장이 끝난 뒤에만 알려 준다. 장중에 뜨면 힌트가 되니까
const why0=d=>M.stocks.flatMap((s,i)=>{const n=s.news.find(n=>n.d===d);if(!n)return[];const A=s.all,G=M.H+d;return[`<div class="tip"><b>${SP[i].name} <span class="${n.up?'up':'dn'}">${sg(A[G][3]/A[G-1][3]-1)}</span></b>${(n.up?SP[i].up:SP[i].dn)[d%2]}</div>`]}).join('');
const loadNews=()=>news=M.stocks.flatMap((s,i)=>{const e=evt(i,S.d);return!e||S.live&&!e.t?[]:[{i,t:e.t?e.t+e.w:0,k:e.w/SUB,up:e.n.up,x:(e.n.up?SP[i].up:SP[i].dn)[S.d%2]}]});
function tickOnce(){sub=0;S.t++;for(const k of Object.keys(S.pos))guard(+k);if(S.ord.length)orders();if(S.t%SUB===0)minute();if(S.t>=NS){if(S.live)roll();else{closeDay();return false}}return true}
// ── 연습 장 흐름 ──
function loop(n){if(!run||mode!=='day'||S.live)return;requestAnimationFrame(loop);if(!last){last=n;return}acc+=Math.min(250,n-last)*S.sp;last=n;let k=0;while(acc>=100&&run){acc-=100;k++;if(!tickOnce())return}if(k&&n-drawT>45){drawT=n;paint(false);idle()}}
function play(){if(S.live||S.done||run)return;run=true;last=0;acc=0;btn();requestAnimationFrame(loop)}
function stop(){run=false;btn();S&&save()}
// ── 실시간 흐름 ── 화면을 닫아 둔 동안의 장도 이어 붙여 예약 주문을 처리한다
function sync(){const n=nowK(),d=n.g-M.H;let k=(d-S.d)*NS+n.t-S.t;if(k<0){sub=0;return 0}const q=k>18;quiet=q;
 while(S.d<d||S.t<n.t){if(q&&!Object.keys(S.pos).length&&!S.ord.length){const to=S.d<d?NS:n.t,h=Math.floor((to-S.t)/(60*SUB));if(S.mind<80)feel(Math.min(80-S.mind,h));S.t=to;S.par=null;if(S.t>=NS)roll()}else tickOnce()}
 quiet=false;sub=n.s%10;return k}
function liveTick(){if(mode!=='day'||!S||!S.live)return clearInterval(timer);if(document.hidden)return;const k=sync();if(k>18){loadNews();save();awaySheet(k)}if(S.mv&&!$('dlg').open)House.moved();paint(false);Acct.tick();Rule.tick();idle()}
function goLive(){clearInterval(timer);timer=setInterval(liveTick,500)}
// 자정: 하루를 결산하고 새 날로 넘어간다. 가진 주식은 그대로 둔다
function roll(){if(S.debt>0){const it=Math.round(S.debt*RATE),c=Math.max(0,Math.min(S.cash,it));S.cash-=c;S.debt+=it-c;S.int=(S.int||0)+it;S.ia=(S.ia||0)+it}const j=judge(),held=Object.keys(S.pos).length;if(S.n||held){S.days.push({d:S.d,r:+j.r.toFixed(5),m:Math.round(S.mind),h:j.happy?1:0,n:S.n,g:Math.round(j.T-S.start)});if(S.days.length>400)S.days.shift();if(j.happy)bloom('L'+S.d);S.rolled=S.d}settle();
 for(const o of Object.values(S.pos))o.t0-=NS;const T=total();Object.assign(S,{d:S.d+1,t:0,start:T,fee:0,slip:0,n:0,trips:[],c:{rev:0,chase:0,nostop:0},ll:{},par:null,ph:[0,0],lt:-10,pk:T,dd:0,off:0,mind:Math.max(55,Math.min(80,S.mind+6))});if(cache.size>300)cache.clear();loadNews()}
// ── 내 계좌 ──
function acct(){if(!S)return;if(S.dot){S.dot=0;$('ac').classList.remove('new');save()}const lv=S.live,w=run;if(!lv)stop();const nm=WHY,day=m=>Math.floor(m/W.min),lab=m=>(lv&&day(m)!==S.d?mdOf(M.H+day(m))+' ':'')+hhmm((m-day(m)*W.min)*SUB);
 const go=()=>{close();if(mode==='home'){save();live()}else{V.off=0;V.cross=-1;paint(true)}};
 Acct.show(()=>{const T=total();return{name:lv?'실시간 장':'4분 연습',net:T,base:A0,today:T-S.start,cash:S.cash,debt:S.debt||0,int:S.int||0,
  items:Object.entries(S.pos).map(([i,o])=>{const p=P(+i),r=(p*(1-FS)-o.avg*(1+FB))/o.avg;if(o.hit===undefined&&S.marks.some(m=>!m.b&&m.i===+i&&m.w==='tgt'&&m.a>=g()*NS+o.t0))o.hit=1;return{i:+i,q:o.q,avg:o.avg,p,r,g:r*o.avg*o.q,m:lineOf(o),nt:o.pl?noteOf(o.pl):o.xs?`<span class="nt">추가 조건 ${o.xs.length}개</span>`:''}}),
  rule:{t:planText(),nt:noteOf(S.plan),memo:S.plan.memo,cap:S.plan.cap,edit:S.done?null:k=>planSheet(false,k,()=>acct())},
  moves:SP.map((_,i)=>({i,r:P(i)/pv(i)-1})),curve:[...(S.cv||[]),[S.d*W.min+S.t/SUB,Math.round(T)]],lab,ord:S.ord.map(x=>({...x,now:P(x.i)})),del:id=>{S.ord=S.ord.filter(x=>x.id!==id);save();if(mode==='day')paint(true)},rsv:mode==='day'?()=>rsv():null,notes:[['오늘 수수료·세금',won(S.fee)],...(lv?[['누적 수수료·세금',won(S.fa||0)]]:[]),...(S.int?[['낸 이자',won(S.int)]]:[]),...(()=>{const x=lv?S.wl||[0,0]:[S.trips.filter(t=>t.g>0).length,S.trips.length];return x[1]?[['승률 ('+x[1]+'번)',Math.round(x[0]/x[1]*100)+'%']]:[]})()],
  away:mode==='home'&&S.away&&S.away.length?S.away.map(x=>({...x,k:(AU[x.why]||'예약매수 실패')+(x.c?` (${x.c})`:''),tm:(x.d===S.d?'':mdOf(M.H+x.d)+' ')+hhmm(x.t)})):null,log:(S.om||[]).concat(S.marks).reverse().map(x=>{const G=Math.floor(x.a/NS);return{b:x.b,i:x.i,s:x.s,p:x.p,q:x.q,g:x.g,v:x.v,l:x.l,k:x.w,w:x.w&&(AU[x.w]||nm[x.w])+(x.c?` · ${x.c}`:''),t:(lv&&G!==g()?mdOf(G)+' ':'')+hhmm(x.a%NS),D:G,dn:lv?mdOf(G)+(G===g()?' 오늘':''):'이 하루',hm:hhmm(x.a%NS),f:feeOf(x)}}),live:lv,feeAll:lv?Math.max(S.fa||0,S.fee):S.fee,ia:S.int||0,ft:lv&&S.ft?ftAll():null,fw:lv?S.fw:null,now0:g(),days:lv?S.days.filter(x=>x.d>=S.born).reverse().map(x=>({...x,t:dayName(M.H+x.d)})):[],
  seen:()=>{S.away=[];save()},pick:i=>{S.sel=i;go()},foot:lv&&mode==='day'?[['오늘 일지',()=>result()],['집과 대출',()=>House.sheet()]]:lv?[['집과 대출',()=>House.sheet()],['장 보러 가기',go]]:null}});if(w)resume=true}
// ── 집과 대출 ──
function settle(){if(!S.live)return;const to=tierOf(total(),S.debt||0),from=S.home;if(to===from)return;S.home=to;S.mv={from:S.mv?S.mv.from:from,to};if(S.mv.from===to)S.mv=null}
function borrow(x){if(!S.live||total()<0||x<1||x>LIM-(S.debt||0))return false;S.cash+=x;S.debt=(S.debt||0)+x;feel(-5);lock=0;say(`${won(x)}을 빌렸다. 지갑은 두꺼운데 어깨가 무겁다.`,'nerv',5);save();return true}
function repay(x){x=Math.min(x,Math.floor(S.cash),S.debt||0);if(x<1)return false;S.cash-=x;S.debt-=x;if(!S.debt)feel(5);lock=0;say(S.debt?`${won(x)}을 갚았다. 어깨가 조금 가볍다.`:'다 갚았다. 발이 땅에서 뜬다.','joy',5);save();return true}
const btn=()=>{const lv=S&&S.live;$('pp').textContent=lv?'일지':S&&S.done?'결과':run?'멈춤':'시작';$('pp').className=lv||run?'':'main';$('spd').hidden=!!lv;$('spd').textContent=(S?S.sp:1)+'배'};
const set=(id,t,c)=>{const e=$(id);if(e.textContent!==t)e.textContent=t;if(c!==undefined&&e.className!==c)e.className=c};
function buildCells(){$('stk').innerHTML=SP.map((s,i)=>`<button data-i="${i}" aria-label="${s.name}"><span></span><b></b></button>`).join('');cells=[...$('stk').children].map(e=>({e,f:e.children[0],b:e.children[1],m:''}))}
const copt=()=>{const i=S.sel,p=P(i),o=S.pos[i];return{i,tf:S.tf,g:g(),t:S.t,px:S.live?p:0,left:S.live?leftText(S.tf,g(),nowK().s):'',avg:o&&o.avg,be:o&&bePx(o),stop:o?stopPx(o):preOf(i)&&preOf(i).sp,tgt:o?tgtPx(o):preOf(i)&&preOf(i).tp,ords:S.ord.filter(x=>x.i===i),marks:S.marks,up:p>=pv(i)}};
// 차트만 크게
function big(){Big.open({title:()=>SP[S.sel].name,price:()=>{const p=P(S.sel),c=p/pv(S.sel)-1;return`${num(p)}원 <b class="${cl(c)}">${sg(c,2)}</b>`},tf:()=>S.tf,setTf:k=>{S.tf=k;$('tfs').querySelectorAll('[data-tf]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tf===String(k)))},opt:copt,tabs:e=>paintTabs(e,S.sel,g(),S.t),info:()=>{const v=S.off||S.done?{}:rrOf(S.sel);return(v.x<2?`<span class="rrb ${v.c}">손익비 ${v.n} : 1</span>`:'')+$('posr').innerHTML},lab:k=>k<2?$(k?'sq':'bq').textContent:S.ord.length?S.ord.length+'개 걸림':'값 정하기',
 acts:[['사기','buy',()=>{$('bb').click();Big.draw()}],['팔기','sell',()=>{$('sb').click();Big.draw()}],['예약','',()=>rsv()]],done:()=>paint(true)})}
const NW=()=>innerWidth<430;
function paint(full){if(!S||mode!=='day'||quiet)return;const T=total(),r=ret(T),i=S.sel,p=P(i),c=p/pv(i)-1,o=S.pos[i],n=S.live?nowK():null;set('dm',won(T));set('dp',`${S.live&&!NW()?'오늘 ':''}${pw(T-S.start)} (${sg(r,2)})`,'n '+cl(Math.round(T-S.start)));set('dc',S.live?hhmm(n.t)+':'+String(n.s%60).padStart(2,'0'):S.done?'장 끝':hhmm(S.t));
 const mk=M.mk[S.d],ip=mktPath(S.d)[S.t]+(S.live?0:mk[0]);set('dx','지수 '+sg(Math.exp(ip)-1,2),cl(Math.round(ip*1e4)));if(S.live){const nt=tierOf(T,S.debt||0),k=S.home+'>'+nt,e=$('hs');if(e.dataset.k!==k){e.dataset.k=k;e.innerHTML=homeIc(S.home)+(nt===S.home?HOMES[nt].s:`<span class="${nt>S.home?'up':'dn'}">${HOMES[nt].s}${nt?'?':' 위기'}</span>`)}}
 cells.forEach((x,k)=>{const a=P(k)/pv(k)-1,m=a>.05?'wow':a>.004?'joy':a<-.012?'sad':'ok';if(x.m!==m){x.m=m;x.f.innerHTML=svg(food(SP[k].art,m),'-6 -6 112 112')}const t=sg(a);if(x.b.textContent!==t){x.b.textContent=t;x.b.className=cl(Math.round(a*1e3))}const q=(k===i?'on':'')+(S.pos[k]?' own':'');if(x.e.className!==q)x.e.className=q});
 set('sn',SP[i].name);set('sp0',num(p)+'원');set('sc',sg(c,2),cl(c));
 let t;if(o){const k=(p*(1-FS)-o.avg*(1+FB))/o.avg,mi=Math.floor((S.t-o.t0)/SUB);$('posr').className='on';t=`<b class="${cl(k)}">${sg(k,2)} (${pw(k*o.avg*o.q)})</b><span>${num(o.q)}주 · 산 값 ${N(o.avg)}${NW()?'':` · ${mi>=60?Math.floor(mi/60)+'시간 ':''}${mi%60}분째`}</span>`}else{$('posr').className='';t=`<span>현금 ${won(S.cash)} · ${S.debt?`빌린 돈 ${won(S.debt)}`:`야금이가 먹은 돈 ${won(S.fee)}`}</span>`}if($('posr').innerHTML!==t)$('posr').innerHTML=t;
 const a=p+tick(p),q=Math.floor(room()/(a*(1+FB))),sq=o?(pct===1?o.q:Math.max(1,Math.floor(o.q*pct))):0;const w1=v=>NW()?won(v).replace(/(만|억)원$/,'$1'):won(v);set('bq',S.off?'오늘은 퇴근':`${num(q)}주 ${w1(q*a)}`);set('sq',o?`${num(sq)}주 ${w1(sq*p)}`:'없음');$('bb').disabled=S.done||!!S.off||q<1;$('sb').disabled=S.done||!o;{const r=o?ruleOf(o):preOf(i)||S.plan,z=r.stop==='px'?num(r.sp):RL.s(r),y=r.tgt==='px'?num(r.tp):RL.t(r),x=`손절 ${z}|익절 ${y}${r.tgt==='no'||!r.half?'':'(½)'}`,e=$('plt');if(e.dataset.x!==x){e.dataset.x=x;e.innerHTML=x.replace('|','<br>')}}{const e=$('rrl'),v=S.off||S.done?{m:'',c:''}:rrOf(i),h=rrHtml(v);if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h;e.className=v.c}}set('rvb',S.ord.length?'예약 '+S.ord.length:'예약');
 if(Big.on)Big.draw(full);else{fitN(V,$('cv').clientWidth);V.L=drawChart($('cv'),{...copt(),n:V.n,off:V.off,cross:V.cross})}if(full&&!Big.on)paintTabs($('tfs'),i,g(),S.t)}
function pay(x){if(!S||!S.live||S.cash+x<0)return false;S.cash+=x;S.start+=x;S.pay=(S.pay||0)+x;save();return true}
function save(){if(!S)return;if(S.live)S.tot=Math.round(total());store(S.live?KL:KF,S)}
let resume=false;
// 내 원칙 정하기와 고치기. sc는 고칠 주식(-1은 기본 원칙), back은 고친 뒤 돌아갈 곳
function planSheet(first,sc=-1,back){const w=run,H=Object.entries(S.pos);if(!S.live)stop();for(const[,o]of H)if(!o.tk)o.tk=[S.plan.tgt,S.plan.half?1:0,S.plan.tp||0];
 const pre=S.live||!first?[]:news.filter(n=>n.t===0),n=nowK();
 Rule.show({first,plan:S.plan,prev:S.pp,sel:S.sel,held:()=>Object.entries(S.pos).map(([i,o])=>({i:+i,q:o.q,avg:o.avg,p:P(+i),r:ruleOf(o),own:!!o.pl})),hi:prevHigh,ma:(i,k)=>avgAt(bars(i,5,g(),S.t),k),be:i=>bePx(S.pos[i]),
  lines:(i,r)=>{const o=S.pos[i],z={avg:o.avg,stop:r.stop,sp:r.stop==='lo'?(sKey(r)===sKey(ruleOf(o))?o.sp:lowOf(i,r.ln||10,1)):r.sp,tgt:tKey(r)===tKey(ruleOf(o))?o.tgt:tgtOf(i,r)};return[stopPx(z),tgtPx(z)]},
  log:(S.pc||[]).slice().reverse().map(x=>({t:x.t,w:`${x.i<0?'기본 원칙':SQ(x).name} · ${x.d===S.d?'오늘':S.live?mdOf(M.H+x.d):'지난 장'} ${hhmm(x.at)}`})),
  save:(i,r,all)=>fix(i,r,all,first),reset:i=>{const o=S.pos[i];if(!o)return;delete o.pl;const c=change(i,o,S.plan);note(i,['기본 원칙으로 되돌림',...c.t]);after(c.w)},
  done:no=>{if(first){close();S.open=1;save();if(S.live){goLive();paint(true);hello()}else{say('09:00. 손에 땀이 난다.','nerv',3);hello();paint(true);resume=false;play()}return}if(back)return back();close();if(mode==='day')paint(true)},
  go:S.live?'들어가기':'09:00 장 시작',
  intro:first?`<figure class="end">${pic(cut({w:360,place:place(),m:'down',guest:'coon',xmas:xm(),min:minNow(),home:S.home}))}</figure>`+(S.live?`<h2>지금 ${hhmm(n.t)}, 장은 열려 있어요</h2><p>이 장은 <b>지금 시각과 똑같이</b> 흘러요. 1분봉은 1분, 5분봉은 5분, 일봉은 하루가 걸려요. 밤에도 주말에도 쉬지 않아요.</p><p>화면을 닫아도 장은 계속 가요. 걸어 둔 손절과 익절은 알아서 체결돼요.</p>`:`<h2>${WD[W.wd(g())]}요일 장 시작 전</h2><p>${S.nth>1?`연습 ${S.nth}일째. `:''}하루 장을 약 4분에 압축해서 연습해요. 장이 끝나면 남은 주식은 자동으로 팔려요.</p>`)+pre.map(n=>{const r=M.stocks[n.i].all[g()][0]/pv(n.i)-1;return`<div class="tip"><b>${SP[n.i].name} <span class="${cl(r)}">${sg(r)}</span></b>어제 끝난 값에서 벌어진 채로 시작해요. 차트에서 확인해 보세요.</div>`}).join(''):''},sc);if(w&&!first)resume=true}
// 이 주식의 손절가와 익절가를 직접 적고 손익비를 바로 본다. 가진 주식은 산 값에서, 아직 안 산 주식은 지금 사는 값에서 잰다
function pxSheet(){if(S.off||S.done)return;const w=run,i=S.sel;if(!S.live)stop();const o0=S.pos[i],p0=P(i),b0=o0?o0.avg:p0+tick(p0),old=o0?ruleOf(o0):preOf(i)||S.plan,rd=v=>{const t=tick(v);return Math.max(t,Math.round(v/t)*t)};
 const s0=o0?stopPx(o0):old.stop==='px'?old.sp:old.stop==='lo'?lowOf(i,old.ln||10,1):old.stop>0?b0*(1-old.stop/100):0,t0=o0?tgtPx(o0):(z=>z?z.px||b0*(1+z.k/100):0)(tgtOf(i,old));
 let sp=rd(s0>0&&s0<p0?s0:Math.min(b0,p0)*.98),tp=rd(t0>p0?t0:Math.max(b0+2*Math.max(b0-sp,0),p0*1.01)),half=!!old.half;
 open(`<h2>${SP[i].name}, 어디서 팔까</h2><p>${o0?`산 값 <b>${num(Math.round(b0))}원</b> · `:''}지금 <b id="xNow"></b></p><h3>익절 <small class="sub">여기까지 오르면 벌고 팔아요</small></h3>${Rule.step('xT',num(tp),'원','<span id="xTs"></span>')}<h3>손절 <small class="sub">여기까지 내리면 자르고 나와요</small></h3>${Rule.step('xS',num(sp),'원','<span id="xSs"></span>')}
 <div id="xR" class="xr" aria-live="polite"></div><div class="row"><button id="x2">익절가를 2 : 1로 맞추기</button></div>
 <div class="row" role="group" aria-label="익절할 때"><button class="chip" data-xh="1">절반만 팔기</button><button class="chip" data-xh="">전부 팔기</button></div>
 <p class="sub">${o0?'정하면 이 주식에만 걸려요.':'정해 두면 이 주식을 살 때 이 값으로 걸려요. 다른 주식은 기본 원칙 그대로예요.'} 손익비에 수수료는 넣지 않았어요.</p>
 <div class="row"><button id="xNo">${!o0&&preOf(i)?'지우기':'닫기'}</button><button id="xOk" class="main">이렇게 정하기</button></div>`);
 const val=k=>+String($(k).value).replace(/[^\d]/g,'')||0,pc=(v,b)=>sg(v/b-1,1);
 function re(){if(!$('xR'))return false;const o=S.pos[i],p=P(i),b=o?o.avg:p+tick(p);sp=val('xS');tp=val('xT');const L=b-sp,G=tp-b,x=G/L,gone=!!o0&&!o;set('xNow',num(p)+'원');set('xTs',tp?`${o?'산 값':'지금 사는 값'}보다 ${pc(tp,b)}`:'');set('xSs',sp?`${o?'산 값':'지금 사는 값'}보다 ${pc(sp,b)}`:'');
  let c='bad',m,n='';if(gone)m='그사이 다 팔렸어요';else if(!sp||!tp)m='손절가와 익절가를 모두 적어 주세요';else if(sp>=p)m='손절가는 지금 값보다 낮아야 해요';else if(tp<=p)m='익절가는 지금 값보다 높아야 해요';else if(G<=0){m='익절해도 산 값보다 낮아요. 잃고 파는 자리예요';n='손해'}else if(L<=0){c='good';m='손절에 닿아도 산 값보다 높아서 잃지 않아요';n='본전 위'}else{const F=tp*(1-FS)-b*(1+FB);c=x<1?'bad':x<2?'mid':'good';n=`손익비 ${x>=10?'10+':x<1?x.toFixed(2):(Math.floor(x*10+1e-9)/10).toFixed(1)} : 1`;m=F<=0?'익절해도 수수료 빼면 손해예요':`맞으면 한 주에 ${num(Math.round(G))}원 벌고, 틀리면 ${num(Math.round(L))}원 잃어요`}
  const h=`${n?`<b>${n}</b>`:''}<span>${m}</span>`;if($('xR').innerHTML!==h)$('xR').innerHTML=h;$('xR').className='xr '+c;$('xOk').disabled=gone||!sp||!tp||sp>=p||tp<=p;$('x2').disabled=!(L>0);$('body').querySelectorAll('[data-xh]').forEach(e=>e.setAttribute('aria-pressed',!!e.dataset.xh===half));return true}
 const fmt=k=>{const v=val(k);if(v)$(k).value=num(rd(v));re()};
 for(const k of['xT','xS']){$(k).oninput=re;$(k).onblur=()=>fmt(k)}
 $('body').querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>{const k=e.dataset.t,v=val(k)||P(i);$(k).value=num(rd(v+ +e.dataset.d*Math.max(tick(v),rd(v*.002))));re()});
 $('body').querySelectorAll('[data-xh]').forEach(e=>e.onclick=()=>{half=!!e.dataset.xh;re()});
 $('x2').onclick=()=>{const o=S.pos[i],p=P(i),b=o?o.avg:p+tick(p),v=b+2*(b-val('xS')),t=tick(v);$('xT').value=num(Math.ceil(v/t-1e-9)*t);re()};
 $('xNo').onclick=()=>{if(!o0&&preOf(i)){delete S.pre[i];save()}close();paint(true)};
 $('xOk').onclick=()=>{fmt('xS');fmt('xT');if($('xOk').disabled)return;const o=S.pos[i],q=o?ruleOf(o):old,r={stop:'px',sp,tgt:'px',tp,half};for(const k of['xs','sn','tn'])if(q[k])r[k]=q[k];if(o)fix(i,r);else{(S.pre=S.pre||{})[i]=r;lock=0;say(`${eun(SP[i].name)} ${num(sp)}원에 자르고 ${num(tp)}원에 판다. 사기 전에 정했다.`,'ok',5);save()}close();paint(true)};
 re();const T=setInterval(()=>{if(!$('dlg').open||!re())clearInterval(T)},500);if(w)resume=true}
const hello=()=>{if(S.plan.memo)say(`오늘도 지킬 말. “${S.plan.memo}”`,'ok',4)};
// 한 주식의 손절·익절을 새 원칙으로 바꾼다. 지고 있는데 손절선을 뒤로 물리면 w=1
function change(i,o,r){const was=ruleOf(o),t=[],a=stopPx(o),p=P(i);let w=0;if(sKey(was)!==sKey(r)){setStop(o,r,i);const b=stopPx(o);t.push(`손절 ${RL.s(was)} → ${RL.s(r)}`);if(p<o.avg&&(r.stop==='no'||a&&b&&b<a*.997))w=1}if(tKey(was)!==tKey(r)){setTgt(i,o,r);o.hit=0;t.push(`익절 ${RL.t(was)}${RL.h(was)} → ${RL.t(r)}${RL.h(r)}`)}{const n=CD0.key(r.xs);if(CD0.key(was.xs)!==n){setX(o,r);t.push(...xCh(was,r))}}return{t,w}}
const xCh=(b,r)=>{const f=l=>(l||[]).map(c=>(c.x==='s'?'손절':'익절')+' 조건 '+CD0.full(c)),A=f(b.xs),B=f(r.xs);return[...B.filter(x=>!A.includes(x)).map(x=>x+' 추가'),...A.filter(x=>!B.includes(x)).map(x=>x+' 뺌')]};
const note=(i,t)=>{(S.pc=S.pc||[]).push({d:S.d,at:S.t,i,t});if(S.pc.length>30)S.pc.shift()},after=w=>{lock=0;if(w){S.c.loose=(S.c.loose||0)+1;feel(-4);say('지는 중에 손절선을 뒤로 물렸다. 도망갈 곳이 멀어졌다.','nerv',5)}save()};
const noteCh=(b,r)=>[['손절',b.sn,r.sn],['익절',b.tn,r.tn]].filter(x=>(x[1]||'')!==(x[2]||'')).map(x=>x[2]?`${x[0]} 설명 “${x[2]}”`:x[0]+' 설명을 지움');
function fix(i,r,all,first){if(i<0){const b=S.plan,t=[],c=x=>x?won(x):'안 정함';if(sKey(b)!==sKey(r))t.push(`손절 ${RL.s(b)} → ${RL.s(r)}`);if(tKey(b)!==tKey(r))t.push(`익절 ${RL.t(b)}${RL.h(b)} → ${RL.t(r)}${RL.h(r)}`);if((b.cap||0)!==(r.cap||0))t.push(`한 번에 사는 돈 ${c(b.cap)} → ${c(r.cap)}`);if((b.memo||'')!==(r.memo||''))t.push(r.memo?`한마디 “${r.memo}”`:'한마디를 지움');t.push(...xCh(b,r),...noteCh(b,r));if(!first&&t.length)S.pp=b;
  let w=0;if(all)for(const[k,o]of Object.entries(S.pos))if(!o.pl)w=change(+k,o,r).w||w;S.plan=r;store('seed-plan-v1',r);if(first||!t.length)return;note(-1,t);after(w);if(!w)say(r.stop==='no'&&b.stop!=='no'?'손절선을 뗐다. 이제부터 맨몸이다.':`원칙을 고쳤다. ${RL.a(r)}.`,r.stop==='no'?'nerv':'ok',5);return}
 const o=S.pos[i];if(!o){lock=0;say(`${eun(SP[i].name)} 그사이 다 팔렸다.`,'wow',5);return}const nc=noteCh(ruleOf(o),r);o.pl=r;const c=change(i,o,r);c.t.push(...nc);if(c.t.length)note(i,c.t);after(c.w);if(!c.w)say(`${SP[i].s}만 따로 정했다. ${lineOf(o)}.`,'ok',5)}
const fresh=(o={})=>({v:1,t:0,cash:o.cash||A0,start:o.cash||A0,pos:{},fee:0,slip:0,n:0,trips:[],marks:[],ord:[],mind:60,sel:0,tf:o.tf||5,sp:o.sp||1,plan:store('seed-plan-v1')||{stop:'2',tgt:'prev',half:true},c:{rev:0,chase:0,nostop:0},ll:{},par:null,ph:[0,0],lt:-10,pk:o.cash||A0,dd:0,md:'down',done:false});
const jumpy=()=>{let b=0,m=-1;M.stocks.forEach((s,i)=>{const r=Math.abs(P(i)/pv(i)-1)/s.sd;if(r>m){m=r;b=i}});return b};
function begin(seed,d,o={}){clearInterval(timer);loadMarket(seed,o.mk);const p=pool();if(d===undefined)d=p[h32(seed,3)%Math.max(1,Math.min(10,p.length))];S={...fresh(o),seed,d,nth:o.nth||1};if(o.mk)S.mk=o.mk;sub=0;S.sel=jumpy();mount();save();planSheet(true)}
const redo=s=>{if(s.marks.length>=240)return;const h={};for(const m of s.marks){if(!m.q){h[m.i]=null;continue}if(h[m.i]===null)continue;const o=h[m.i]||(h[m.i]={q:0,avg:0});if(m.b){o.avg=(o.avg*o.q+m.p*m.q)/(o.q+m.q);o.q+=m.q}else{if(m.q>o.q){h[m.i]=null;continue}m.g=Math.round((m.p-o.avg)*m.q-Math.floor(m.p*m.q*FS)-o.avg*m.q*FB);m.v=o.avg;o.q-=m.q;m.l=o.q;if(!o.q)delete h[m.i]}}};
const up0=s=>{redo(s);s.days=s.days||[];s.ord=s.ord||[];s.debt=s.debt||0;if(s.home===undefined)s.home=3;if(s.fa===undefined)s.fa=s.fee;if(!s.wl)s.wl=[s.trips.filter(x=>x.g>0).length,s.trips.length];if(!s.cv){const m=s.marks[0];s.cv=[[m?(Math.floor(m.a/NS)-M.H)*1440+Math.floor(m.a%NS/SUB):s.d*1440+Math.floor(s.t/SUB),A0]]}return s};
// 첫 화면에서 집만 볼 때: 자리를 비운 동안의 장을 따라잡고 저장한다
function peek(){const s=store(KL);if(!s||!s.live||!s.pos){S=null;return false}loadLive(s.mk);S=up0(s);loadNews();sync();loadNews();save();return true}
// 1억으로 처음부터. 지난 기록은 남긴다
function reset(){close();const d=S.days,tf=S.tf;loadLive();const k=nowK();S={...fresh({tf}),live:true,d:k.g-M.H,t:k.t,days:d,born:k.g-M.H,open:1,debt:0,home:3,cv:[[(k.g-M.H)*1440+Math.floor(k.t/SUB),A0]]};S.sel=jumpy();mount();save();goLive()}
// 실시간 장에 들어가기(처음이면 새 계좌, 아니면 이어서)
function live(){const s=store(KL),n=nowK();loadLive(s&&s.live&&s.pos?s.mk:null);if(s&&s.live&&s.pos){S=up0(s);mount();const k=sync();loadNews();save();if(!S.open)return planSheet(true);goLive();paint(true);hello();if(k>1080||S.away&&S.away.length||S.rolled!==undefined)awaySheet(k);return}
 S={...fresh({tf:1}),live:true,d:n.g-M.H,t:n.t,days:[],born:n.g-M.H,debt:0,home:3,cv:[[(n.g-M.H)*1440+Math.floor(n.t/SUB),A0]]};sub=0;S.sel=jumpy();S.md='down';mount();save();planSheet(true)}
function awaySheet(k){const A=S.away||[],mi=Math.round(k/SUB),T=total(),ia=S.ia||0;S.away=[];S.ia=0;const rd=S.rolled!==undefined?S.days.filter(x=>x.d===S.rolled)[0]:null;S.rolled=undefined;save();if(!A.length&&!rd&&!ia&&mi<180)return;
 open(`<figure class="end">${pic(cut({w:360,place:place(),m:A.some(x=>x.why==='stop')?'nerv':'ok',guest:'coon',gm:A.length||ia?'eat':'',xmas:xm(),min:minNow(),home:S.home}))}</figure><h2>자리를 비운 사이</h2><p>${mi>=60?Math.floor(mi/60)+'시간 '+(mi%60?mi%60+'분':''):mi+'분'} 동안 장이 계속 흘렀어요. ${A.length?'걸어 둔 예약이 일했어요.':'체결된 예약은 없어요.'}</p>
 ${A.slice(-6).map(x=>`<div class="tip"><b>${{stop:'손절',tgt:'익절',rb:'예약매수',rs:'예약매도',no:'예약매수 실패'}[x.why]} · ${SP[x.i].name}${x.g===undefined?'':` <span class="${cl(x.g)}">${pw(x.g)}</span>`}</b>${x.d===S.d?'오늘':mdOf(M.H+x.d)} ${hhmm(x.t)}에 ${num(x.p)}원${x.why==='rb'?`에 ${num(x.q)}주를 샀어요`:x.why==='no'?'에 닿았는데 현금이 모자랐어요':`에 ${x.q?num(x.q)+'주가 ':''}저절로 팔렸어요${x.l?`. ${num(x.l)}주가 남았어요`:''}`}.${x.c?` 조건: ${x.c}`:''}</div>`).join('')}${rd?`<div class="tip"><b>${mdOf(M.H+rd.d)} 결산 <span class="${cl(rd.r)}">${sg(rd.r,2)}</span></b>${rd.h?'돈과 마음을 모두 지켜서 꽃이 한 송이 피었어요.':`마음 ${rd.m}점. 새 날이 밝았어요.`}</div>`:''}${ia?`<div class="tip"><b>야금은행 이자 <span class="dn">-${won(ia)}</span></b>빌린 돈 ${won(S.debt)}에 하루 0.03%씩 붙어요.</div>`:''}<p class="big c">${won(T)}</p><button id="ok" class="main">장으로 돌아가기</button>`);$('ok').onclick=()=>{close();if(S.mv)return House.moved();paint(true)}}
function mount(){show('day');S.ord=S.ord||[];if(!S.live)redo(S);if(S.live)loadLive(S.mk);else loadMarket(S.seed,S.mk);lock=0;hush();V.off=0;V.cross=-1;run=false;resume=false;loadNews();$('ac').classList.toggle('new',!!S.dot);
 buildCells();$('tfs').innerHTML=tabsHTML(S.tf);$('pc').innerHTML=[.1,.25,.5,1].map(x=>`<button class="chip" data-p="${x}" aria-pressed="${pct===x}">${x===1?'전부':x*100+'%'}</button>`).join('')+'<button id="rvb">예약</button>'+(S.live?'<button id="lnb">대출</button>':'');$('hs').hidden=!S.live;$('mkb').firstChild.textContent=MOOD[mkMood(S.mk,S.d)||'x']||'장 바꾸기';btn();paint(true)}
// 장 바꾸기. 가진 주식은 지금 값에 팔고, 지난 기록에는 골목 번호를 붙여 둔 채 새 차트로 간다. 계좌와 날짜는 이어진다
const ftAll=()=>{const s=S.mk?S.mk.s:0,o={};for(const[k,a]of Object.entries(S.ft||{})){const q=k.includes('-')?k:s+'-'+k,b=o[q]||(o[q]=[0,0,0,0]);a.forEach((x,i)=>b[i]+=x)}return o};
function move(x){const tf=S.tf,sp=S.sp;resume=false;if(!S.live){close();return begin(newSeed(),undefined,{tf,sp,mk:x&&(x.s||x.m)?{s:x.s,m:x.m}:undefined})}
 sync();S.ord=[];S.pre={};for(const k of Object.keys(S.pos))sell(+k,S.pos[k].q,P(+k),'손');const s=S.mk?S.mk.s:0,tag=l=>(l||[]).map(y=>y.s===undefined&&y.i>=0?{...y,s}:y);
 if(S.ft)S.ft=ftAll();S.om=(S.om||[]).concat(tag(S.marks)).slice(-240);S.marks=[];S.trips=tag(S.trips);S.away=[];S.pc=tag(S.pc);S.ll={};S.par=null;if(x)S.mk={s:x.s,m:x.m,seed:newSeed(),d:S.d};else delete S.mk;
 loadLive(S.mk);S.sel=jumpy();S.open=1;mount();save();close();goLive();lock=0;say(`${mkName(S.mk,S.d)}으로 옮겨 왔다. 처음 보는 차트다.`,'ok',5)}
function closeDay(){run=false;S.ord=[];for(const k of Object.keys(S.pos))sell(+k,S.pos[k].q,P(+k,S.t),'close');S.done=true;S.pk=Math.max(S.pk,total());S.dd=Math.min(S.dd,(total()-S.pk)/Math.max(S.pk,1e7));save();btn();paint(true);result()}
function judge(){const T=total(),r=ret(T),A=S.trips,w=A.filter(x=>x.g>0),l=A.filter(x=>x.g<=0),av=a=>a.length?a.reduce((s,x)=>s+x.g,0)/a.length:0,act=S.n>0||S.live&&Object.keys(S.pos).length>0;
 const g1=r>-.02,g2=S.mind>=60,g3=act&&!S.c.rev&&!S.c.nostop&&!S.c.chase&&!S.c.loose,g4=S.fee<=5e5,gross=A.reduce((s,x)=>s+x.g,0)+S.fee,happy=act&&g1&&g2;
 const ty=!act?['구경한 달수','smug','cafe','sloth','한 주도 안 샀다. 잃은 돈도 없다. 이것도 실력이다.']:S.c.rev>1?['욱한 달수','mad','office','hog','잃고 바로 다시 샀다. 시장은 사과하지 않는다.']:r<-.04?['영혼이 나간 달수','dead','office','coon','오늘은 여기까지. 몸은 퇴근했다.']:gross>0&&r<0&&!happy?['야금이 밥 주는 달수','cry','office','coon','벌긴 벌었는데 수수료로 다 나갔다.']:happy&&r>.01?['칼퇴하는 달수','joy','bath','coon','챙길 만큼 챙기고 집에 왔다. 물이 따뜻하다.']:happy&&r>=0?['평온한 달수','joy','bath','coon','크게 벌진 않았다. 대신 저녁이 맛있다.']:happy?['칼손절 달수','ok','bath','coon','작게 잃고 끝냈다. 이게 지키는 거다.']:g1?['심장이 바쁜 달수','nerv','ride','sloth','돈은 지켰는데 마음이 지쳤다.']:['비 맞은 달수','sad','ride','mole','오늘은 졌다. 내일은 우산을 챙기자.'];
 return{T,r,A,w,l,av,g1,g2,g3,g4,happy,ty,act}}
function tips(){const o=[],G=g(),E=S.done?NS:S.t;for(const x of S.trips){if(x.s!==undefined)continue;const q=path(x.i,G).p;
  if(x.why==='stop'){let m=1e15;for(let k=x.t1;k<=Math.min(E,x.t1+60*SUB);k++)m=Math.min(m,q[k]);const z=m/x.out-1;if(z<-.01)o.push([-z*x.cost,'손절이 돈을 지켰어요',`${hhmm(x.t1)}에 ${eul(SP[x.i].name)} 자른 뒤, 한 시간 안에 ${sg(z)} 더 내렸어요.`])}
  if(x.why!=='stop'&&x.r<-.03)o.push([(-x.r-.0223)*x.cost,'늦게 잘랐어요',`${SP[x.i].name}에서 ${sg(x.r)}. -2% 손절을 걸었다면 약 ${won((-x.r-.0223)*x.cost)} 덜 잃었어요.`]);
  if(x.why!=='stop'&&x.r<0&&x.t0>=0){const b=bars(x.i,5,G,E);let c=0;for(let k=0;k<b.length;k++){const e=b[k][5]-G*NS+5*SUB;if(e<=x.t0+SUB||e>x.t1)continue;c=b[k][3]<avgAt(b,20,k)?c+1:0;if(c===6){const d=(b[k][3]-x.out)/x.avg*x.cost;if(d>5e4)o.push([d,'20선이 먼저 말해 줬어요',`${SP[x.i].name} 5분봉이 20선 아래로 6봉 이어진 ${hhmm(e)}에 팔았다면 약 ${won(d)} 덜 잃었어요.`]);break}}}
  if(x.why==='손'&&x.r>.005){let m=0;for(let k=x.t1;k<=E;k++)m=Math.max(m,q[k]);const z=m/x.out-1;if(z>.02)o.push([z*x.cost*.5,'조금 일찍 내렸어요',`${eun(SP[x.i].name)} 판 뒤에 최대 ${sg(z)} 더 올랐어요. 절반만 파는 방법도 있어요.`])}}
 o.sort((a,b)=>b[0]-a[0]);const seen=new Set(),r=o.filter(x=>!seen.has(x[1])&&seen.add(x[1])).slice(0,2).map(x=>[x[1],x[2]]);
 if(S.c.rev)r.push(['욱해서 다시 샀어요',`잃고 6분 안에 같은 걸 다시 산 게 ${S.c.rev}번이에요. 한 바퀴 걷고 와도 늦지 않아요.`]);if(S.c.chase&&r.length<3)r.push(['뛰어가서 샀어요',`5분 사이 크게 튄 걸 따라 산 게 ${S.c.chase}번이에요.`]);if(S.c.loose&&r.length<3)r.push(['손절선을 뒤로 물렸어요',`지는 중에 손절선을 ${S.c.loose}번 뒤로 물렸어요. 원칙은 다 팔고 나서 고치는 게 덜 흔들려요.`]);
 if(S.n)r.push(['야금이의 식사량',`${S.n}번 사고팔아 ${won(S.fee)}을 먹었어요. ${S.fee>=1e5?`하루 일당을 10만원으로 치면 출근 ${Math.round(S.fee/1e5)}일치예요.`:'하루치도 안 돼요. 알뜰해요!'} 호가 차이로 나간 돈은 ${won(S.slip)}이에요.`]);
 if(S.ph[1])r.push(['카더라 적중률',`${S.ph[1]}번 떠들어서 ${S.ph[0]}번 맞았어요.`]);return r}
const WHY={stop:'손절',tgt:'익절',rb:'예약매수',rs:'예약매도',close:'장 마감','손':'직접'},dayLabel=()=>S.live?dayName(g()):WD[W.wd(g())]+'요일';
function diary(j){const w=j.w.length,n=j.A.length;return[`[매매 일지] ${dayLabel()}${S.live?' · 실시간 장':' · 4분 연습'}`,`손익 ${pw(j.T-S.start)} (${sg(j.r,2)})`,`매매 ${n}번 · 승률 ${n?Math.round(w/n*100):0}% · 손익비 ${j.w.length&&j.l.length?(j.av(j.w)/-j.av(j.l)).toFixed(2):'-'} · 가장 크게 줄었을 때 ${sg(S.dd,2)}`,`수수료·세금 ${won(S.fee)} · 원칙 ${planText()}`,...(S.plan.sn?['손절 조건: '+S.plan.sn]:[]),...(S.plan.tn?['익절 조건: '+S.plan.tn]:[]),...(S.live?[`사는 집 ${HOMES[S.home].n}${S.debt?` · 빌린 돈 ${won(S.debt)}`:''}`]:[]),...j.A.map(x=>`${hhmm(x.t0)}~${hhmm(x.t1)} ${SQ(x).name} ${sg(x.r,2)} ${pw(x.g)} (${WHY[x.why]})`)].join('\n')}
// 결과. 실시간 장에서는 언제든 볼 수 있는 일지이고, 퇴근을 눌러야 그날이 마무리된다
function result(){const lv=S.live,fin=!lv||S.off,j=judge(),n=j.A.length,nd=lv?0:nextDay(S.d),nb=fin&&j.happy&&bloom((lv?'L':'d'+S.seed+'-')+S.d),hd=Object.keys(S.pos).length;const st=(ok,t,x)=>`<div class="${ok?'':'no'}"><b>${ok?'성공':fin?'아깝다':'아직'}</b>${t}<br>${x}</div>`,[tt,tm,tp,tg,tx]=j.ty;
 open(`<figure class="end">${pic(cut({w:360,place:fin?tp:place(),m:fin?tm:S.md||'down',guest:fin?tg:'coon',gm:!j.g4||tm==='cry'?'eat':'',r:1+j.r*2,bite:S.dd<-.02||hd&&j.r<0?1:0,fee:j.g4?1:1.35,fx:1,xmas:xm(),up:j.r>=0,min:lv?minNow():undefined,home:lv?S.home:3}))}</figure>
 <h2 class="c">${fin?tt:dayLabel()+' 일지'}</h2><p class="c">${fin?tx:`지금 ${hhmm(S.t)}. 장은 계속 열려 있어요.`}</p><p class="c big ${cl(Math.round(j.T-S.start))}">${pw(j.T-S.start)}<small>${sg(j.r,2)}</small></p>
 ${lv?`<button id="hsb" class="hsum">${homeIc(S.home)}<span>${HOMES[S.home].n}<small>${S.debt?`빌린 돈 ${won(S.debt)}`:'빌린 돈 없음'} · 내 돈 ${won(j.T)}</small></span><i>›</i></button>`:''}${fin?j.happy?`<p class="wish">행복한 트레이더가<br>한 명 늘었어요</p><p class="sub c">${nb?'꽃이 한 송이 피었어요. ':''}지금까지 ${FL.n}송이</p>`:'<p class="sub c">하루 손실 -2% 안쪽, 마음 60점 이상이면 꽃이 피어요.</p>':`<button id="offw" class="main">오늘은 퇴근하기</button><p class="sub c">${j.happy?'지금 퇴근하면 꽃이 피어요.':!j.act?'한 번이라도 사고판 날, 돈과 마음을 지키고 퇴근하면 꽃이 피어요.':'하루 손실 -2% 안쪽, 마음 60점 이상일 때 퇴근하면 꽃이 피어요.'}</p>`}
 <div class="stamps">${st(j.g1,'돈 지키기','하루 -2% 안쪽')}${st(j.g2,'마음 지키기',Math.round(S.mind)+'점 / 60점부터')}${st(j.g3,'원칙 지키기','욱하기·추격·맨몸·미루기 0번')}${st(j.g4,'야금이 굶기기','50만원 아래로')}</div>
 ${n?`<div class="nums"><div><b>${Math.round(j.w.length/n*100)}%</b>승률</div><div><b>${j.w.length&&j.l.length?(j.av(j.w)/-j.av(j.l)).toFixed(1):'-'}</b>손익비</div><div><b>${Math.round(j.A.reduce((s,x)=>s+x.t1-x.t0,0)/n/SUB)}분</b>평균 보유</div><div><b>${sg(S.dd)}</b>최대 하락</div></div>
 <h3>오늘의 매매일지</h3><ul class="log">${j.A.map((x,k)=>`<li><button data-r="${k}"${x.s===undefined?'':' disabled'}><span>${hhmm(x.t0)} ${SQ(x).name}<small>${Math.max(1,Math.round((x.t1-x.t0)/SUB))}분 · ${WHY[x.why]}</small></span><b class="${cl(x.g)}">${sg(x.r,2)}<small>${pw(x.g)}</small></b></button></li>`).join('')}</ul><p class="sub">누르면 그 매매를 차트에서 다시 볼 수 있어요.</p>`:''}
 <div class="rl"><div><b>내 원칙</b>${planText()}${S.plan.cap?`<br>한 번에 ${won(S.plan.cap)}까지`:''}${S.plan.memo?`<br>“${esc(S.plan.memo)}”`:''}${noteOf(S.plan)}${(()=>{const k=(S.pc||[]).filter(x=>x.d===S.d).length;return k?`<span class="sub" style="display:block">오늘 ${k}번 고쳤어요</span>`:''})()}</div><button id="jpl">수정</button></div>
 ${lv?'<button id="jco" class="mst"><span>매매습관 피드백<small>내 매매 기록에서 습관을 찾아 줘요</small></span>›</button>':''}
 ${tips().map(x=>`<div class="tip"><b>${x[0]}</b>${x[1]}</div>`).join('')}${(()=>{const y=lv?S.d>0?why0(S.d-1):'':why0(S.d);return y?`<h3>${lv?'어제':'오늘'} 크게 움직인 뒷이야기</h3>${y}<p class="sub">재미로만 읽어요. 뒷이야기는 장이 끝난 다음에만 나와요.</p>`:''})()}${lv&&S.days.length?`<h3>지난 날</h3><ul class="log">${S.days.slice(-7).reverse().map(x=>`<li class="dy"><span>${dayName(M.H+x.d)}<small>${x.h?'꽃 핀 날':'마음 '+x.m+'점'} · 매매 ${x.n}번</small></span><b class="${cl(x.r)}">${sg(x.r,2)}</b></li>`).join('')}</ul>`:''}
 ${lv?`<div class="row"><button id="bk0"${fin?' class="main"':''}>${fin?'다시 장 보기':'장으로 돌아가기'}</button><button id="cp">일지 복사</button></div><div class="row"><button id="hm">처음으로</button><button id="rs">1억으로 다시 시작</button></div>`:`<div class="row">${nd?'<button id="nx" class="main">다음 장날로</button>':''}<button id="nw"${nd?'':' class="main"'}>새 장으로</button></div><div class="row"><button id="cp">일지 복사</button><button id="hm">처음으로</button></div>`}`);
 if(lv){$('jco').onclick=()=>Coach.show(0);$('hsb').onclick=()=>House.sheet();$('bk0').onclick=()=>{close();paint(true)};if(!fin)$('offw').onclick=()=>{S.off=1;settle();save();S.mv?House.moved(result):result()};else if(S.off)$('bk0').onclick=()=>{S.off=0;save();close();paint(true)};let sure=0;$('rs').onclick=()=>{if(!sure){sure=1;$('rs').textContent='정말요? 한 번 더 누르기';return}reset()}}
 else{if(nd)$('nx').onclick=()=>{close();begin(S.seed,nd,{cash:S.cash,nth:S.nth+1,tf:S.tf,sp:S.sp,mk:S.mk})};$('nw').onclick=()=>{close();begin(newSeed(),undefined,{tf:S.tf,sp:S.sp,mk:S.mk})}}
 $('jpl').onclick=()=>planSheet(false,-1,()=>result());$('hm').onclick=()=>home();$('cp').onclick=async()=>{const t=diary(j);try{await navigator.clipboard.writeText(t);$('cp').textContent='복사했어요'}catch{$('cp').outerHTML=`<textarea readonly id="cpt" rows="6">${t}</textarea>`;$('cpt').select()}};
 $('body').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const x=j.A[+b.dataset.r];S.sel=x.i;S.tf=x.t1-x.t0>90*SUB?5:1;$('tfs').innerHTML=tabsHTML(S.tf);V.cross=-1;V.off=Math.max(0,Math.floor(((S.done?NS:S.t)-x.t1)/(S.tf*SUB))-10);close();paint(true);say(`${hhmm(x.t0)}에 사서 ${hhmm(x.t1)}에 팔았다. ${sg(x.r,2)}.`,x.g>0?'joy':'sad',9)})}
const newSeed=()=>1+Math.floor(Math.random()*999999);
function init(){$('pp').onclick=()=>{if(S.live)return result();if(S.done)return result();if(!S.open&&S.t===0)return planSheet(true);run?stop():play()};$('spd').onclick=()=>{S.sp=S.sp>=4?1:S.sp*2;btn();save()};$('dbk').onclick=()=>{if(!S.live)stop();home()};
 $('stk').onclick=e=>{const b=e.target.closest('[data-i]');if(b){S.sel=+b.dataset.i;V.off=0;V.cross=-1;paint(true)}};$('tfs').onclick=e=>{const b=e.target.closest('[data-tf]');if(!b)return;S.tf=isNaN(+b.dataset.tf)?b.dataset.tf:+b.dataset.tf;V.off=0;V.cross=-1;$('tfs').querySelectorAll('[data-tf]').forEach(x=>x.setAttribute('aria-pressed',x===b));paint(false)};
 $('hs').onclick=e=>{e.stopPropagation();House.sheet()};$('ac').onclick=e=>{e.stopPropagation();acct()};$('dg').onclick=()=>acct();$('pc').onclick=e=>{if(e.target.closest('#lnb'))return House.loan('in');if(e.target.closest('#rvb'))return rsv();const b=e.target.closest('[data-p]');if(!b)return;pct=+b.dataset.p;$('pc').querySelectorAll('[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===b));paint(false)};
 $('bb').onclick=()=>{lock=0;buy(S.sel)};$('sb').onclick=()=>{lock=0;const o=S.pos[S.sel];if(o)sell(S.sel,pct===1?o.q:Math.max(1,Math.floor(o.q*pct)),P(S.sel),'손')};$('pl').onclick=()=>!S.pos[S.sel]&&preOf(S.sel)?pxSheet():planSheet(false,S.pos[S.sel]?S.sel:-1);$('rrl').onclick=()=>pxSheet();
 $('zi').onclick=()=>{zoomN(V,$('cv').clientWidth,.75);paint(false)};$('zo').onclick=()=>{zoomN(V,$('cv').clientWidth,1.34);paint(false)};chartTouch($('cv'),V,()=>paint(false));
 addEventListener('resize',()=>paint(true));document.fonts&&document.fonts.ready.then(()=>S&&mode==='day'&&paint(true));$('zb').onclick=big;$('mkb').onclick=()=>Mkt.show();document.addEventListener('visibilitychange',()=>{if(document.hidden){if(run)stop();else if(S&&S.live&&mode==='day')save()}else if(S&&S.live&&mode==='day')liveTick()});$('dlg').addEventListener('close',()=>{if(mode==='day'&&S&&!S.done){S.open=S.live?1:S.open;if(S.live)goLive();paint(true);if(!S.live&&resume&&S.open){resume=false;play()}}})}
return{move,hold:()=>{const w=run;if(!S.live)stop();if(w)resume=true},init,keepPlan:()=>{store('seed-plan-v1',S.plan);save()},NAME,begin,live,peek,acct,rsv,big,rec,reset,borrow,repay,pay,settle,save,roll,newSeed,nowK,setClock:f=>{clock=f},resume:()=>{S=store(KF);if(!S)return home();sub=0;mount();if(S.done)result();else if(!S.open)planSheet(true)},restore:s=>{sub=0;if(s.live){store(KL,s);return live()}S=s;mount();if(S.done)result()},halt:()=>clearInterval(timer),get S(){return S},stop,play,tickOnce,sync,liveTick,buy,sell,total,P,paint,pool,result,judge,tips,diary,planSheet,awaySheet,set pct(x){pct=x}}})();
