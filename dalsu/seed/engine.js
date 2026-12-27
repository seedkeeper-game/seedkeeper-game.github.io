// 시세 엔진: 실제 일봉에서 뽑은 '캔들 모양' 표본(P)과 변동성 특성으로 가상 종목을 만든다
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function tick(p){return p<2000?1:p<5000?5:p<20000?10:p<50000?50:p<200000?100:p<500000?500:1000}
function snap(p){const t=tick(p);return Math.max(1,Math.round(p/t)*t)}
// md: 분위기. m(up·dn·sd)이 a일부터 b일까지 하루 몸통에 조금씩 얹힌다
function makeMarket(P,seed,specs,days,md){const MD=(d,sd,q,an)=>!md||!md.m||d<md.a||d>md.b?0:md.m==='up'?sd*.17:md.m==='dn'?-sd*.17:-.13*Math.log(q/an);
 const R=rng(seed),U=(a,b)=>a+(b-a)*R(),warm=80;
 const m=P.m,mk=[];let h=1;
 for(let i=0;i<days+warm;i++){const j=(R()*m.t.length/2|0)*2,s=Math.sqrt(h),g=m.t[j]*s,b=m.t[j+1]*s;
  mk.push([g*m.sd,b*m.sd+.0003-m.sd*m.sd/2]);const e=Math.max(-4*s,Math.min(4*s,g+b));h=1-m.a-m.b+m.a*e*e+m.b*h}
 const idx=[];let ix=1000;for(let i=warm;i<days+warm;i++){ix*=Math.exp(mk[i][0]+mk[i][1]);idx.push(+ix.toFixed(2))}
 const stocks=specs.map(sp=>{const g=P.g[sp.k],q=a=>{const u=R();return u<.5?a[0]+(a[1]-a[0])*u*2:a[1]+(a[2]-a[1])*(u-.5)*2};
  const sd=q(g.sd)*(sp.x||1),beta=q(g.beta)*(sp.x||1);let h=1,v=0,drift=0,left=0,anc=0,prev=snap(sp.p*Math.exp(U(-.5,.5)));const c=[],news=[];
  for(let i=0;i<days+warm;i++){const j=(R()*g.t.length/5|0)*5,t=g.t,s=Math.sqrt(h),k=s*sd;
   const eg=t[j]*k,eb=t[j+1]*k,z=t[j]+t[j+1];
   let gap=eg+beta*mk[i][0],body=eb+beta*mk[i][1]-sd*sd/2+(left>0&&!(md&&md.m==='sd')?drift:0);left--;if(md&&i-warm===md.a)anc=prev;body+=MD(i-warm,sd,prev,anc);
   gap=Math.max(-.35,Math.min(.26,gap));
   const lim=[prev*.7,prev*1.3],cl=x=>Math.max(Math.ceil(lim[0]/tick(lim[0]))*tick(lim[0]),Math.min(Math.floor(lim[1]/tick(lim[1]))*tick(lim[1]),snap(x)));
   const o=cl(prev*Math.exp(gap)),e=cl(o*Math.exp(body)),hi=Math.max(o,e,cl(Math.max(o,e)*Math.exp(t[j+2]*k))),lo=Math.min(o,e,cl(Math.min(o,e)*Math.exp(-t[j+3]*k)));
   v=g.rho*v+t[j+4];const ab=Math.min(5,Math.abs(Math.log(e/prev))/Math.hypot(sd,beta*m.sd)),lv=v+g.vc*(ab-.75),vol=Math.max(100,Math.round(sp.v/prev*Math.exp(lv)));
   if(i>=warm){c.push([o,hi,lo,e,vol]);
    const mv=e/prev-1,big=Math.abs(eg+eb)>2.6*sd&&Math.abs(mv)>.03;
    if(big){const real=lv>1.15;news.push({d:i-warm,up:mv>0,mv,real});if(real){drift=Math.sign(mv)*sd*.1;left=8}}}
   const x=Math.max(-4,Math.min(4,z))*s;h=1-g.a-g.b+g.a*x*x+g.b*h;prev=e}
  return{...sp,c,news,sd,beta}});
 return{seed,idx,stocks,mk:mk.slice(warm)}}

const h32=(...a)=>{let h=2166136261;for(const x of a){h^=x;h=Math.imul(h,16777619);h^=h>>>13}return h>>>0};
// 게임 기간 앞에 붙는 긴 과거(주봉·월봉용). 같은 방식으로 만들고 이어지는 가격에 맞춘다
function addHistory(P,M,n){const m=P.m,R0=rng(h32(M.seed,77)),mk=[];let q=1;
 for(let i=0;i<n;i++){const j=(R0()*m.t.length/2|0)*2,s=Math.sqrt(q),g=m.t[j]*s,b=m.t[j+1]*s;mk.push([g*m.sd,b*m.sd+.0003-m.sd*m.sd/2]);const e=Math.max(-4*s,Math.min(4*s,g+b));q=1-m.a-m.b+m.a*e*e+m.b*q}
 M.stocks.forEach((st,ix)=>{const g=P.g[st.k],t=g.t,sd=st.sd,cap=[4,6,9][st.k];let best=null,br=1e9;
  for(let a=0;a<14;a++){const R=rng(h32(M.seed,ix,a,5)),o=[];let h=1,v=0,x=0,mx=0,mn=0;
   for(let i=0;i<n;i++){const j=(R()*g.t.length/5|0)*5,s=Math.sqrt(h),k=s*sd,eg=t[j]*k,eb=t[j+1]*k,gp=Math.max(-.3,Math.min(.25,eg+st.beta*mk[i][0])),bd=Math.max(-.3-gp,Math.min(.25-Math.max(0,gp),eb+st.beta*mk[i][1]-sd*sd/2)),op=x+gp,cl=op+bd,hi=Math.max(op,cl)+t[j+2]*k,lo=Math.min(op,cl)-t[j+3]*k;
    v=g.rho*v+t[j+4];const ab=Math.min(5,Math.abs(gp+bd)/Math.hypot(sd,st.beta*m.sd));o.push([op,hi,lo,cl,v+g.vc*(ab-.75),x]);x=cl;mx=Math.max(mx,x);mn=Math.min(mn,x);const z=Math.max(-4,Math.min(4,t[j]+t[j+1]))*s;h=1-g.a-g.b+g.a*z*z+g.b*h}
   const r=Math.exp(mx-mn);if(r<br){br=r;best=o}if(r<cap)break}
  const f=Math.log(st.c[0][0])-best[n-1][3],cv=x=>snap(Math.exp(x+f));
  const H=best.map(b=>{const o=cv(b[0]),c=cv(b[3]);return[o,Math.max(o,c,cv(b[1])),Math.min(o,c,cv(b[2])),c,Math.max(100,Math.round(st.v/Math.exp(b[5]+f)*Math.exp(b[4])))]});st.all=H.concat(st.c)});M.H=n;return M}
if(typeof module!=='undefined')module.exports={makeMarket,addHistory,rng,h32,tick,snap};
