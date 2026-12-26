// 분봉 엔진: 일봉 하나를 15초 걸음으로 풀어낸다. 시가·고가·저가·종가·거래량이 일봉과 꼭 맞는다.
// SHAPE_S: 하루 중 출렁임 모양, SHAPE_V: 하루 중 거래량 모양 (실제 5분봉 약 2만 일치에서 잰 값)
const SUB=6;
const SHAPE_S=[3.22,2.21,1.95,1.72,1.6,1.45,1.45,1.33,1.28,1.21,1.18,1.14,1.12,1.07,1.04,1.03,.99,.98,.95,.92,.9,.9,.88,.85,.84,.83,.82,.8,.79,.78,.75,.76,.73,.76,.73,.72,.73,.72,.73,.75,.76,.76,.76,.76,.74,.77,.76,.76,.84,.82,.82,.84,1.03];
const SHAPE_V=[7,5,4.4,3.7,3.4,3.1,2.9,2.7,2.6,2.4,2.3,2.2,2.1,2,1.9,1.9,1.8,1.8,1.7,1.6,1.6,1.6,1.5,1.4,1.4,1.4,1.4,1.3,1.6,1.4,1.2,1.6,1.4,1.3,1.2,1.1,1.2,1.2,1.2,1.2,1.3,1.3,1.3,1.4,1.4,1.7,1.5,1.6,1.9,1.9,2,2.2,3.1];
// 24시간 장의 시간대별 출렁임(30분 간격): 아침 9시와 밤 10시 반 무렵이 가장 바쁘고 새벽은 조용하다
const SHAPE_S24=[.95,.9,.85,.8,.75,.72,.7,.68,.66,.64,.6,.55,.5,.5,.55,.65,.8,.95,2.2,1.6,1.35,1.2,1.1,1,.85,.85,.95,1,1.05,1.1,1.25,1.1,.95,.9,.9,.95,1,1,1.05,1.1,1.15,1.15,1.2,1.2,1.3,1.7,1.6,1.3],SHAPE_V24=SHAPE_S24.map(x=>x**1.6);
// 24시간 장을 실제 하루처럼: 하루 움직임의 60%는 실제 정규장(09:00~15:30)에, 실제 5분봉에서 잰 모양 그대로 몰아 준다. 나머지 시간은 조용하고 밤 10시 반 무렵만 조금 바쁘다
const DAYN=(()=>{const n=192,s=[],v=[],a=(A,x)=>A[Math.min(A.length-1,Math.floor(x*A.length))],inn=i=>i>=72&&i<124;for(let i=0;i<n;i++){s.push(inn(i)?a(SHAPE_S,(i-72)/52):a(SHAPE_S24,i/n));v.push(inn(i)?a(SHAPE_V,(i-72)/52):a(SHAPE_V24,i/n))}
 const fit=(A,p,sh)=>{let q=0,w=0;A.forEach((x,i)=>{inn(i)?q+=x**p:w+=x**p});const f=(sh/q)**(1/p),g=((1-sh)/w)**(1/p);return A.map((x,i)=>x*(inn(i)?f:g))};return[fit(s,2,.6),fit(v,1,.68)]})();
// 2026-12-27부터: 하루 폭은 그대로 두고, 퇴근 뒤에도 할 게 있게 저녁 몫을 늘렸다. 낮 정규장 45%, 17시~자정 38%(22시 반이 가장 바쁨), 나머지 17%
const DAYE=(()=>{const n=192,k=i=>i>=72&&i<124?0:i>=136?1:2,EV=[1,1,1.05,1.05,1.1,1.1,1.15,1.15,1.2,1.2,1.25,1.25,1.2,1.2,1.15,1.15,1.1,1.1,1.1,1.1,1.1,1.15,2.3,1.9,1.65,1.5,1.35,1.2],a=(A,x)=>A[Math.min(A.length-1,Math.floor(x*A.length))],mk=(D,A24,p,sh)=>{const s=[];for(let i=0;i<n;i++)s.push(k(i)===0?a(D,(i-72)/52):k(i)===1?EV[(i-136)>>1]**(3-p):a(A24,i/n));const w=[0,0,0];s.forEach((x,i)=>w[k(i)]+=x**p);return s.map((x,i)=>x*(sh[k(i)]/w[k(i)])**(1/p))};return[mk(SHAPE_S,SHAPE_S24,2,[.45,.38,.17]),mk(SHAPE_V,SHAPE_V24,1,[.48,.38,.14])]})();
const PROF={};
function prof(min,nw){const key=min+(nw===2?'e':nw?'n':'');if(PROF[key])return PROF[key];const full=min===1440,SS=nw===2?DAYE[0]:nw?DAYN[0]:full?SHAPE_S24:SHAPE_S,SV=nw===2?DAYE[1]:nw?DAYN[1]:full?SHAPE_V24:SHAPE_V,n=min*SUB,s=new Float64Array(n),v=new Float64Array(min),at=(a,x)=>{const y=Math.max(0,Math.min(a.length-1,x*a.length-.5)),i=Math.floor(y),f=y-i;return a[i]*(1-f)+a[Math.min(a.length-1,i+1)]*f};
 let q=0,w=0;for(let i=0;i<n;i++){s[i]=at(SS,(i+.5)/n);q+=s[i]*s[i]}q=Math.sqrt(q);for(let i=0;i<n;i++)s[i]/=q;for(let i=0;i<min;i++){v[i]=at(SV,(i+.5)/min);w+=v[i]}for(let i=0;i<min;i++)v[i]/=w;
 const cum=new Float64Array(n+1);for(let i=0;i<n;i++)cum[i+1]=cum[i]+s[i]*s[i];return PROF[key]={s,v,cum}}
function dayPath(c,o){const R=o.R,min=o.min||390,n=min*SUB,{s,v,cum}=prof(min,o.nw),O=c[0],H=Math.log(c[1]/O),L=Math.log(c[2]/O),C=Math.log(c[3]/O),rg=Math.max(H-L,1e-5),hb=Math.max(0,C),lb=Math.min(0,C),ev=o.ev,tk=o.tick;
 let g2=null;const N=()=>{if(g2!==null){const t=g2;g2=null;return t}const a=Math.sqrt(-2*Math.log(1-R())),b=6.283185307*R();g2=a*Math.sin(b);return a*Math.cos(b)};
 const S=rg/P1.k,x=new Float64Array(n+1),best=new Float64Array(n+1),e=.12*rg;let bs=1e9;
 for(let k=0;k<(o.K||12);k++){let a=P1.vv*N(),z=0;x[0]=0;const m0=o.mkt,be=o.beta||0;
  for(let i=0;i<n;i++){if(i%SUB==0)a=P1.va*a+Math.sqrt(1-P1.va*P1.va)*P1.vv*N();const df=Math.sqrt(-Math.log(1-R())*1.0+.35);z=N()*df*.86*Math.exp(a-P1.vv*P1.vv/2);let r=S*s[i]*z;if(m0)r+=be*(m0[i+1]-m0[i]);
   if(ev&&i>=ev.t&&i<ev.t+ev.w)r+=ev.J*(1-Math.exp(-(i-ev.t+1)*3/ev.w)-(1-Math.exp(-(i-ev.t)*3/ev.w)))/(1-Math.exp(-3));x[i+1]=x[i]+r}
  const t0=ev?ev.t:0,gap=C-x[n],c0=cum[t0],cw=cum[n]-c0;let mx=0,mn=0;for(let i=1;i<=n;i++){if(i>t0)x[i]+=gap*(cum[i]-c0)/cw;if(x[i]>mx)mx=x[i];if(x[i]<mn)mn=x[i]}
  mx=Math.max(mx,hb);mn=Math.min(mn,lb);const sc=Math.abs(Math.log((H-hb+e)/(mx-hb+e)))+Math.abs(Math.log((lb-L+e)/(lb-mn+e)));
  if(sc<bs){bs=sc;best.set(x);best.mx=mx;best.mn=mn}}
 // 고가·저가를 넘으면 벽에 튕기듯 접고, 모자라면 늘린다
 const fu=best.mx>hb+1e-9?Math.max(1,(H-hb)/(best.mx-hb)):1,fd=best.mn<lb-1e-9?Math.max(1,(lb-L)/(lb-best.mn)):1,p=new Float64Array(n+1),u=S*Math.sqrt(1/min)*P1.u;let iH=0,iL=0,vH=-9,vL=9;
 for(let i=0;i<=n;i++){let y=best[i];y=y>hb?hb+(y-hb)*fu:y<lb?lb-(lb-y)*fd:y;for(let q=0;q<4&&(y>H||y<L);q++)y=y>H?2*H-y:2*L-y;if(y>vH){vH=y;iH=i}if(y<vL){vL=y;iL=i}y+=(i%SUB?u*P1.w:u)*N();y=Math.max(L,Math.min(H,y));const q=O*Math.exp(y),t=tk(q);p[i]=Math.max(c[2],Math.min(c[1],Math.round(q/t+(R()-.5)*(i%SUB?.75:.6))*t))}
 p[iH]=c[1];p[iL]=c[2];p[0]=O;p[n]=c[3];
 const vol=new Float64Array(n);let av=0,tot=0;for(let j=0;j<min;j++){const i=j*SUB,r=Math.abs(best[i+SUB]-best[i])/(S*Math.sqrt(cum[i+SUB]-cum[i])+1e-12);av=P1.ra*av+Math.sqrt(1-P1.ra*P1.ra)*P1.rv*N();let w=v[j]*Math.exp(P1.rc*(Math.min(4,r)-.8)+av);if(ev&&i>=ev.t)w*=1+ev.v*Math.exp(-(i-ev.t)/(SUB*25));for(let k=0;k<SUB;k++){const f=w*(.5+R());vol[i+k]=f;tot+=f}}
 const f=c[4]/tot;for(let i=0;i<n;i++)vol[i]=Math.max(1,Math.round(vol[i]*f));return{p,v:vol}}
var P1={k:1.42,vv:.3,va:.93,u:.2,w:2.1,ra:.5,rv:.5,rc:.45};
// 분봉 엔진 2 (실시간 장은 2026-12-27부터). 옛 방식은 그날의 고가·저가에 맞추려고 길을 늘리고 접어서, 고점을 뚫으면 실제보다 자주 되밀렸다.
// 이번에는 고점과 저점에 닿는 때를 확률대로 먼저 뽑고, 그 사이를 '벽을 넘지 않는 무작위 걸음'(3차원 브라운 다리)으로 잇는다. 하루 봉은 그대로라 끝값은 같다
function dayPath2(c,o){const R=o.R,min=o.min||390,n=min*SUB,{s,v}=prof(min,o.nw),O=c[0],H=Math.log(c[1]/O),L=Math.log(c[2]/O),C=Math.log(c[3]/O),rg=Math.max(H-L,1e-5),ev=o.ev,tk=o.tick;
 let g2=null;const N=()=>{if(g2!==null){const t=g2;g2=null;return t}const a=Math.sqrt(-2*Math.log(1-R())),b=6.283185307*R();g2=a*Math.sin(b);return a*Math.cos(b)};
 const m0=o.mkt,be=o.beta||0,T=new Float64Array(n+1),x=new Float64Array(n+1),best=new Float64Array(n+1),clk=new Float64Array(n+1);let top=-9;
 for(let k=0;k<(m0?PB.K:1);k++){
  // 출렁임에 따라 빨라졌다 느려졌다 하는 시계
  let a=PB.vv*N(),q=0;T[0]=0;for(let i=0;i<n;i++){if(i%SUB===0)a=PB.va*a+Math.sqrt(1-PB.va*PB.va)*PB.vv*N();q+=s[i]*s[i]*Math.exp(2*a)*(-Math.log(1-R())+.35);T[i+1]=q}
  if(ev&&ev.J){const J=ev.J/rg,add=q*Math.min(4,3*J*J);let e=0;for(let i=ev.t;i<n;i++){if(i<ev.t+ev.w)e+=add/ev.w;T[i+1]+=e}q+=e}
  for(let i=1;i<=n;i++)T[i]/=q;
  // 닿는 순서와 때: (첫 벽까지) × (벽에서 벽까지) × (끝값까지)의 확률에서 뽑는다
  const G=26,sg=rg/PB.k,W=[];let ws=0;const f1=(d,t)=>{const z=Math.max(d/sg,.02);return z/t**1.5*Math.exp(-z*z/2/t)},f2=(t)=>{let y=0;for(let j=0;j<3;j++){const z=(2*j+1)*rg/sg;y+=(z*z/t-1)*Math.exp(-z*z/2/t)}return Math.max(0,y)/t**1.5};
  for(let u=0;u<2;u++){const A=u?H:-L,B=u?C-L:H-C;for(let p=0;p<G;p++)for(let r=p+1;r<=G;r++){const t1=(p+.5)/(G+1),t2=(r-p)/(G+1),t3=1-t1-t2,w=f1(A,t1)*f2(t2)*f1(B,Math.max(t3,.01));ws+=w;W.push([ws,u,t1,t1+t2])}}
  const y=R()*ws,pk=W.find(w=>w[0]>=y)||W[W.length-1],J=()=>(R()-.5)/(G+1),at=t=>{let lo=0,hi=n;while(lo<hi){const m=lo+hi>>1;T[m]<t?lo=m+1:hi=m}return lo},hiF=pk[1];
  let ia=at(Math.max(0,pk[2]+J())),ib=at(Math.min(1,pk[3]+J()));const X1=hiF?H:L,X2=hiF?L:H;if(X1===0)ia=0;if(X2===C&&(X2===H?C>=H:C<=L))ib=n;if(ib<=ia)ib=Math.min(n,ia+1);if(ib<=ia)ia=ib-1;
  // 벽 X에서 출발해 y로 가는 길. d는 벽에서 안쪽으로 잰 거리
  const leg=(i0,i1,X,y,sd)=>{const m=i1-i0,st=i1>i0?1:-1,K=Math.abs(m);x[i0]=X;if(!K)return;const D=Math.abs(y-X),t0=T[i0],tt=Math.abs(T[i1]-t0)||1e-12,b=[0,0,0],E=[D,0,0],P=new Float64Array(3*(K+1));let far=0;
   for(let tr=0;tr<6;tr++){b[0]=b[1]=b[2]=0;for(let j=1;j<=K;j++){const dt=Math.abs(T[i0+j*st]-T[i0+(j-1)*st]),z=sg*Math.sqrt(dt);for(let e=0;e<3;e++){b[e]+=z*N();P[3*j+e]=b[e]}}
    far=0;for(let j=1;j<=K;j++){const f=Math.abs(T[i0+j*st]-t0)/tt;let r=0;for(let e=0;e<3;e++){const w=P[3*j+e]-f*b[e]+f*E[e];r+=w*w}r=Math.sqrt(r);if(r>far)far=r;x[i0+j*st]=X+sd*r}if(far<=rg)break}
   if(far>rg)for(let j=1;j<K;j++){const i=i0+j*st;let d=Math.abs(x[i]-X);if(d>rg){d=2*rg-d;if(d<0)d=rg*R();x[i]=X+sd*d}}
   x[i1]=y};
  const s1=hiF?-1:1;leg(ia,0,X1,0,s1);const im=at((T[ia]+T[ib])/2),mid=Math.min(ib,Math.max(ia,im)),ym=(H+L)/2+rg*Math.max(-.46,Math.min(.46,N()*.2));if(mid>ia&&mid<ib){leg(ia,mid,X1,ym,s1);leg(ib,mid,X2,ym,-s1)}else{x[ia]=X1;x[ib]=X2}if(ib<n)leg(ib,n,X2,C,-s1);x[0]=0;x[n]=C;
  // 지수와 가장 닮게 움직인 길을 고른다
  let sc=0;if(m0){let p=0,r=0,w=0;const h=SUB*(min/26|0);for(let i=h;i<=n;i+=h){const u=x[i]-x[i-h],z=m0[i]-m0[i-h];p+=u*z;r+=u*u;w+=z*z}sc=p/Math.sqrt(r*w+1e-18)*Math.sign(be||1)}
  if(sc>top){top=sc;best.set(x);clk.set(T);best.a=ia;best.b=ib;best.h=hiF}}
 const p=new Float64Array(n+1),u=rg/PB.k*Math.sqrt(1/min)*PB.u;let iH=best.h?best.a:best.b,iL=best.h?best.b:best.a;
 for(let i=0;i<=n;i++){let y=best[i]+(i%SUB?u*PB.w:u)*N();y=Math.max(L,Math.min(H,y));const q=O*Math.exp(y),t=tk(q);p[i]=Math.max(c[2],Math.min(c[1],Math.round(q/t+(R()-.5)*(i%SUB?PB.r1:PB.r0))*t))}
 if(iH===0&&c[1]!==O)iH=1;if(iL===0&&c[2]!==O)iL=iH===1?2:1;if(iH===n&&c[1]!==c[3])iH=n-1;if(iL===n&&c[2]!==c[3])iL=iH===n-1?n-2:n-1;p[iH]=c[1];p[iL]=c[2];p[0]=O;p[n]=c[3];
 const vol=new Float64Array(n);let av=0,tot=0;for(let j=0;j<min;j++){const i=j*SUB,b=rg/PB.k*Math.sqrt(1/min)*(s[i]*Math.sqrt(n)),r=Math.abs(best[i+SUB]-best[i])/(b+1e-12);av=P1.ra*av+Math.sqrt(1-P1.ra*P1.ra)*P1.rv*N();let w=v[j]*Math.exp(P1.rc*(Math.min(4,r)-.8)+av);if(ev&&i>=ev.t)w*=1+ev.v*Math.exp(-(i-ev.t)/(SUB*25));for(let k=0;k<SUB;k++){const f=w*(.5+R());vol[i+k]=f;tot+=f}}
 const f=c[4]/tot;for(let i=0;i<n;i++)vol[i]=Math.max(1,Math.round(vol[i]*f));return{p,v:vol}}
var PB={k:1.5,vv:.3,va:.93,K:3,u:.2,w:1.2,r1:.5,r0:.4};
if(typeof module!=='undefined')module.exports={dayPath,prof,SUB,P1};
