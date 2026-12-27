// 시간대별 봉(1분~월)과 차트 그리기. 모든 시간대가 같은 15초 미만 걸음(분당 6번)에서 나온다
// 장 두 가지: WF는 09:00~15:30을 압축한 장, WL은 지금 시각과 똑같이 가는 24시간 장(한국 시각)
const DAY=864e5,E0=Date.UTC(2026,11,1)/DAY,LSEED=97;
// 2026-12-27부터 실시간 장의 움직임을 실제 주식 수준으로 낮췄다. 이미 사고판 기록이 있는 12/25·12/26 두 날은 예전 봉을 그대로 두고, 앞뒤 가격을 여기에 맞춰 잇는다
const LSEED2=19,KD=84,KEEP={"mk":[[-0.0013851276297815434,0.004796008640710786],[-0.003218255585390509,-0.016319675807157027]],"s":[{"b":2.127838407233357,"sd":0.02108549090353772,"c":[[93600,95900,91900,94100,1955008],[94100,94800,89900,90000,1283792]],"n":[]},{"b":2.0819481622725724,"sd":0.023674233924224974,"c":[[15810,15940,15720,15880,3808054],[15880,15880,14970,15250,3904925]],"n":[]},{"b":2.336867058089003,"sd":0.03361183094598352,"c":[[103200,112200,102500,111900,3719820],[111900,111900,100100,101900,2470748]],"n":[]},{"b":1.828172086131759,"sd":0.02802480133431032,"c":[[30900,30900,30000,30700,3409579],[30700,30700,28750,29050,5122390]],"n":[]},{"b":2.32272835153155,"sd":0.055599805666794996,"c":[[10510,10670,10350,10580,7613327],[10580,10580,10050,10080,8855754]],"n":[]},{"b":2.057579711358994,"sd":0.0490126155976206,"c":[[122500,129200,85800,85800,4526459],[85800,111500,62100,83100,511912]],"n":[{"d":84,"up":false,"mv":-0.2995918367346939,"real":true}]}]};
const WF={k:'f',min:390,ns:390*SUB,open:540,H:1440,back:{1:2,5:6,15:12,60:24},wk:g=>Math.floor(g/5),wk0:w=>w*5,mo:g=>Math.floor(g/21),mo0:m=>m*21,wd:g=>g%5};
const WL={k:'l',min:1440,ns:1440*SUB,open:0,H:2200,back:{1:1,5:1,15:2,60:8},dn:g=>E0-60+g-2200,g:n=>n-E0+60+2200,wk:g=>Math.floor((WL.dn(g)+3)/7),wk0:w=>WL.g(w*7-3),dt:g=>new Date(WL.dn(g)*DAY),mo:g=>{const d=WL.dt(g);return d.getUTCFullYear()*12+d.getUTCMonth()},mo0:m=>WL.g(Date.UTC(Math.floor(m/12),m%12,1)/DAY),wd:g=>(WL.dn(g)+3)%7};
let W=WF,NS=WF.ns;const setW=w=>{W=w;NS=w.ns};
const TFS=[['1분',1],['5분',5],['15분',15],['60분',60],['일','d'],['주','w'],['월','m']];
let M=null;const cache=new Map(),memo=(k,f)=>{let v=cache.get(k);if(v===undefined){v=f();cache.set(k,v)}return v};
function loadMarket(seed,mk){setW(WF);const ky=mk?mk.s+mk.m:'0';setSP(mk);if(M&&M.seed===seed&&M.w===WF&&M.ky===ky)return;cache.clear();M=addHistory(PARAMS,makeMarket(PARAMS,seed,SP,120,mk&&{m:mk.m,a:20,b:120}),WF.H);M.w=WF;M.ky=ky}
const flat=()=>{for(const s of M.stocks){const A=s.all;for(let k=1;k<A.length;k++){const o=A[k-1][3],c=A[k];c[0]=o;if(o>c[1])c[1]=o;if(o<c[2])c[2]=o}}};
// 실시간 장은 모두가 같은 하나의 시장이다. 쉬는 시간이 없으니 하루 시작값은 어제 끝값
function loadLive(mk){setW(WL);const ky=mkKey(mk);setSP(mk);if(M&&M.w===WL&&M.ky===ky)return;cache.clear();
 if(mk){M=addHistory(PARAMS,makeMarket(PARAMS,mk.seed,SP,60+1500,{m:mk.m,a:Math.max(1,mk.d-40),b:mk.d+MOOD_D}),WL.H);M.w=WL;M.ky=ky;return flat()}
 M=addHistory(PARAMS,makeMarket(PARAMS,LSEED2,SP,60+1500),WL.H);M.w=WL;M.ky=ky;M.org=1;M.seed=LSEED;const a=WL.H+KD,b=a+KEEP.s[0].c.length;KEEP.mk.forEach((x,k)=>M.mk[KD+k]=x);
 M.stocks.forEach((s,i)=>{const A=s.all,q=KEEP.s[i],mul=(k0,k1,f)=>{for(let k=k0;k<k1;k++){const c=A[k];for(let j=0;j<4;j++)c[j]=snap(c[j]*f);c[4]=Math.max(100,Math.round(c[4]/f))}};mul(0,a,q.c[0][0]/A[a-1][3]);mul(b,A.length,q.c[q.c.length-1][3]/A[b-1][3]);q.c.forEach((c,k)=>A[a+k]=c.slice());A[a-1][3]=q.c[0][0];s.news=s.news.filter(n=>n.d<KD||n.d>=KD+q.c.length).concat(q.n)});
 flat()}
// 그날 소식이 장중 언제 터지는지
function evt(i,d){return memo('e'+i+'|'+d,()=>{const st=M.stocks[i],n=st.news.find(n=>n.d===d);if(!n)return null;const g=M.H+d,c=st.all[g],pv=st.all[g-1][3],R=rng(h32(M.seed,i,d,9)),gap=Math.log(c[0]/pv),bd=Math.log(c[3]/c[0]);
 if(Math.abs(gap)>Math.abs(bd)||Math.sign(bd)!==(n.up?1:-1)||Math.abs(bd)<.012)return{n,t:0,w:1,J:0,v:2};
 return{n,t:SUB*(W===WL?420+Math.floor(R()*990):6+Math.floor(R()*290)),w:SUB*(3+Math.floor(R()*6)),J:bd*(n.real?.4+.6*R():.85+.7*R()),v:4+3*R()}})}
function mktPath(d){return memo('k'+d,()=>{const[a,q]=M.mk[d],b=W===WL?a+q:q,R=rng(h32(M.seed,d,31)),s=.0105,h=Math.max(0,b)+s*(.15+.5*R()),l=Math.min(0,b)-s*(.15+.5*R());return dayPath([1,Math.exp(h),Math.exp(l),Math.exp(b),1e6],{R,min:W.min,nw:W===WL&&!(M.org&&d>=KD&&d<KD+KEEP.mk.length),tick:()=>1e-7,K:8}).p.map(Math.log)})}
function path(i,g){return memo(i+'|'+g,()=>{const st=M.stocks[i],d=g-M.H,kp=M.org&&d>=KD&&d<KD+KEEP.s[i].c.length,o={R:rng(h32(M.seed,i,g,3)),tick,min:W.min,nw:W===WL&&!kp,K:d<0?7:W===WL?9:12};if(d>=0){o.mkt=mktPath(d);o.beta=kp?KEEP.s[i].b:st.beta;o.ev=evt(i,d)}return dayPath(st.all[g],o)})}
function minBars(i,g,m,t){const f=()=>{const q=path(i,g),w=m*SUB,n=Math.max(1,Math.ceil(t/w)),out=[];for(let b=0;b<n;b++){const s=b*w,e=Math.min(t,s+w);let o=b?q.p[s+1]:q.p[0],h=o,l=o,v=0;for(let k=s;k<=e;k++){if(k>s||!b){const x=q.p[k];if(x>h)h=x;if(x<l)l=x}if(k<e)v+=q.v[k]}out.push([o,h,l,q.p[e],v,g*NS+s])}return out};return t>=NS?memo('m'+i+'|'+g+'|'+m,f):f()}
function partDay(i,g,t){if(t>=NS)return[...M.stocks[i].all[g],g*NS];const q=path(i,g);let h=q.p[0],l=h,v=0;for(let k=0;k<=t;k++){const x=q.p[k];if(x>h)h=x;if(x<l)l=x;if(k<t)v+=q.v[k]}return[q.p[0],h,l,q.p[t],v,g*NS]}
const fold=(a,b)=>a?[a[0],Math.max(a[1],b[1]),Math.min(a[2],b[2]),b[3],a[4]+b[4],a[5]]:b.slice();
function bars(i,tf,g,t){const A=M.stocks[i].all;
 if(typeof tf==='number'){const past=memo('p'+i+'|'+tf+'|'+g,()=>{let o=[];for(let k=W.back[tf];k>0;k--)if(g-k>=0)o=o.concat(minBars(i,g-k,tf,NS));return o});return past.concat(minBars(i,g,tf,t))}
 const today=partDay(i,g,t);if(tf==='d')return memo('d'+i+'|'+g,()=>{const s=Math.max(0,g-320);return A.slice(s,g).map((c,k)=>[...c,(s+k)*NS])}).concat([today]);
 const of=tf==='w'?W.wk:W.mo,at0=tf==='w'?W.wk0:W.mo0,cur=of(g),b=memo(tf+i+'|'+g,()=>{const o=[];for(let w=cur-(tf==='w'?160:75);w<cur;w++){const a=at0(w),z=at0(w+1);if(a<0)continue;let f=null;for(let k=a;k<z;k++)f=fold(f,[...A[k],k*NS]);o.push(f)}let f=null;for(let k=Math.max(0,at0(cur));k<g;k++)f=fold(f,[...A[k],k*NS]);return{o,f}});return b.o.concat([fold(b.f,today)])}
const avgAt=(b,n,k=b.length-1)=>{if(k<n-1)return null;let s=0;for(let j=k-n+1;j<=k;j++)s+=b[j][3];return s/n};
// RSI(14). 와일더 방식: 첫 값은 14번 평균, 그다음은 앞 평균 13 + 새 값 1. 오르내림이 전혀 없으면 50
const RN=14;function rsiOf(b,n=RN){const o=new Array(b.length).fill(null);let u=0,d=0;for(let k=1;k<b.length;k++){const x=b[k][3]-b[k-1][3],a=x>0?x:0,c=x<0?-x:0;if(k<=n){u+=a/n;d+=c/n;if(k<n)continue}else{u=(u*(n-1)+a)/n;d=(d*(n-1)+c)/n}o[k]=u+d<1e-9?50:100*u/(u+d)}return o}
let rsiOn=true;try{rsiOn=localStorage.getItem('seed-rsi-v1')!=='0'}catch{}
// 매물대: 화면에 보이는 봉들의 거래량을 가격대별로 모은다. 봉 하나의 거래량은 저가에서 고가까지 고르게 나눈다
let mpOn=true;try{mpOn=localStorage.getItem('seed-mp-v1')!=='0'}catch{}
const MPN=12;function profile(b,s,e,lo,hi){const o=new Array(MPN).fill(0),d=(hi-lo)/MPN;if(!(d>0))return null;let t=0;for(let k=s;k<e;k++){const c=b[k],a=(c[2]-lo)/d,z=(c[1]-lo)/d,w=z-a;t+=c[4];if(w<1e-6){o[Math.min(MPN-1,Math.max(0,Math.floor(a)))]+=c[4];continue}for(let j=Math.max(0,Math.floor(a));j<MPN&&j<z;j++)o[j]+=c[4]*Math.max(0,Math.min(z,j+1)-Math.max(a,j))/w}return t>0?{o:o.map(x=>x/t),d}:null}
function align(b){const a=avgAt(b,5),c=avgAt(b,20),d=avgAt(b,60);return a===null||d===null?0:a>c&&c>d?1:a<c&&c<d?-1:0}
const hhmm=s=>{if(s<0)return'어제 '+hhmm(((s%NS)+NS)%NS);const x=W.open+Math.min(W===WL?1439:W.min,Math.floor(s/SUB));return String(x/60|0).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
const WD=['월','화','수','목','금','토','일'],mdOf=g=>{const d=WL.dt(g);return(d.getUTCMonth()+1)+'/'+d.getUTCDate()},dayName=g=>W===WL?mdOf(g)+' '+WD[W.wd(g)]:WD[W.wd(g)]+'요일';
function barLabel(tf,a,g){const d=Math.floor(a/NS),k=g-d;if(typeof tf==='number')return(k?(k===1?'어제 ':W===WL?mdOf(d)+' ':k+'일 전 '):'')+hhmm(a%NS);
 if(W===WL){const t=WL.dt(d);return tf==='d'?dayName(d):tf==='w'?mdOf(d)+' 주':t.getUTCFullYear()+'년 '+(t.getUTCMonth()+1)+'월'}
 if(tf==='d')return k?k+'일 전 ('+WD[W.wd(d)]+')':'오늘';if(tf==='w'){const w=W.wk(g)-W.wk(d);return w?w+'주 전':'이번 주'}const w=W.mo(g)-W.mo(d);return w?w+'달 전':'이번 달'}
// 이 봉이 끝나기까지 남은 실제 시간(실시간 장에서만)
function leftText(tf,g,sec){const f=(x)=>{const h=Math.floor(x/3600),m=Math.floor(x%3600/60),s=String(x%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+s:m+':'+s};if(typeof tf==='number')return f(tf*60-sec%(tf*60));if(tf==='d')return f(86400-sec);const e=(tf==='w'?W.wk0(W.wk(g)+1):W.mo0(W.mo(g)+1))-g;return e>1?e+'일 남음':f(86400-sec)}
let COL=null,COLt=0;function cols(){const n=performance.now();if(!COL||n-COLt>700){COL={};for(const k of['ink','sub','line','up','dn','bg','m5','m20','m60','rsi'])COL[k]=getComputedStyle($('c-'+k)).color;COLt=n}return COL}
const N=x=>Math.round(x).toLocaleString();const vol=v=>v>=1e8?(v/1e8).toFixed(1)+'억':v>=1e4?(v/1e4).toFixed(v>=1e6?0:1)+'만':String(Math.round(v));
const FT='"IBM Plex Sans KR",system-ui,sans-serif';
function drawChart(cv,o){const b=bars(o.i,o.tf,o.g,o.t),w0=cv.clientWidth,H=cv.clientHeight,dp=Math.min(2.5,window.devicePixelRatio||1);if(!w0||!H)return null;if(o.px){const c=b[b.length-1]=b[b.length-1].slice();c[3]=o.px;if(o.px>c[1])c[1]=o.px;if(o.px<c[2])c[2]=o.px}if(cv.width!==Math.round(w0*dp)||cv.height!==Math.round(H*dp)){cv.width=Math.round(w0*dp);cv.height=Math.round(H*dp)}
 const x=cv.getContext('2d'),C=cols();x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,w0,H);x.lineJoin='round';
 const ax=58,pw=w0-ax,top=33,bot=18,can=H>=185,rh=rsiOn&&can?Math.max(42,Math.min(100,Math.round((H-top-bot)*.23))):0,vb=H-bot-(rh?rh+7:0),vh=Math.round((H-top-bot)*(rh?.13:.18)),ph=vb-top-vh-6,n=Math.max(8,Math.min(o.n,b.length)),off=Math.max(0,Math.min(o.off|0,b.length-n)),s=b.length-n-off,w=pw/(n+.8),bw=Math.max(1,Math.min(w*.74,13)),X=k=>(k-s)*w+w/2+2;
 if(cv.rh!==rh){cv.rh=rh;cv.parentNode.style.setProperty('--rh',(rh?rh+7:0)+'px')}
 let hi=-1,lo=1e15,mv=1,kh=s,kl=s;for(let k=s;k<s+n;k++){const c=b[k];if(c[1]>hi){hi=c[1];kh=k}if(c[2]<lo){lo=c[2];kl=k}if(c[4]>mv)mv=c[4]}
 // 가까이 걸어 둔 예약은 화면 안에 들어오게 범위를 조금 넓힌다
 let hi2=hi,lo2=lo;for(const r of o.ords||[]){if(r.p>hi2&&r.p<hi+(hi-lo)*.7)hi2=r.p;if(r.p<lo2&&r.p>lo-(hi-lo)*.7)lo2=r.p}
 const pad=Math.max((hi2-lo2)*.09,tick(hi)*1.2),y0=hi2+pad,y1=lo2-pad,Y=p=>top+(y0-p)/(y0-y1)*ph;
 x.font='13px '+FT;x.textBaseline='middle';
 // 가로 눈금
 x.lineWidth=1;const cy=off?-99:Math.max(top+8,Math.min(top+ph-8,Y(b[b.length-1][3]))),cd=cy<top+ph-30,hid=y=>y>cy-(o.left&&!cd?36:17)&&y<cy+(o.left&&cd?36:17),st=(y0-y1)/4;for(let k=0;k<4;k++){const p=snap(y1+st*(k+.5)),y=Math.round(Y(p))+.5;x.strokeStyle=C.line;x.beginPath();x.moveTo(0,y);x.lineTo(pw,y);x.stroke();if(hid(y))continue;x.fillStyle=C.sub;x.textAlign='left';x.fillText(N(p),pw+5,y)}
 // 날짜가 바뀌는 곳과 시간 글자
 let lx=-99;for(let k=s;k<s+n;k++){const a=b[k][5],p=k?b[k-1][5]:a;let t='';if(typeof o.tf==='number'){const nd=Math.floor(a/NS)!==Math.floor(p/NS);if(nd){x.strokeStyle=C.sub;x.setLineDash([2,4]);x.beginPath();x.moveTo(X(k)-w/2,top);x.lineTo(X(k)-w/2,H-bot);x.stroke();x.setLineDash([])}const e=(a%NS)/SUB;if(nd)t=Math.floor(a/NS)===o.g?'오늘':dayName(Math.floor(a/NS));else if(e%(o.tf===1?15:o.tf===5?60:o.tf===15?(W===WL?360:120):(W===WL?720:420))===0&&e)t=hhmm(a%NS)}
  else if(k){const G=Math.floor(a/NS),q=W.mo(G),z=o.tf==='d'?1:o.tf==='w'?3:12;if(Math.floor(q/z)!==Math.floor(W.mo(Math.floor(p/NS))/z)){if(W===WL){const d=WL.dt(G);t=o.tf==='m'?d.getUTCFullYear()+'년':(d.getUTCMonth()+1)+'월'}else{const m=W.mo(o.g)-q;t=m>=12?Math.round(m/12)+'년 전':m?m+'달 전':'이번 달'}}}
  if(t&&X(k)-lx>58&&X(k)<pw-24){x.fillStyle=C.sub;x.textAlign='center';x.fillText(t,Math.max(20,X(k)),H-8);lx=X(k)}}
 // 매물대. 봉 뒤에 왼쪽부터 눕혀 그리고, 가장 두꺼운 곳만 진하게 칠한다
 const MP=mpOn?profile(b,s,s+n,lo,hi):null;let mp1=null;if(MP){const m=Math.max(...MP.o),j1=MP.o.indexOf(m);MP.o.forEach((v,j)=>{const y=Y(lo+(j+1)*MP.d),h=Y(lo+j*MP.d)-y,W0=v/m*pw*.36;x.fillStyle=j===j1?C.m20:C.sub;x.globalAlpha=j===j1?.42:.2;x.fillRect(0,y+.75,W0,Math.max(1,h-1.5))});x.globalAlpha=1;mp1=[pw*.36,Y(lo+(j1+.5)*MP.d),Math.round(m*100)+'%']}
 // 봉과 거래량
 for(let k=s;k<s+n;k++){const c=b[k],u=c[3]>=c[0],cx=X(k);x.fillStyle=x.strokeStyle=u?C.up:C.dn;x.lineWidth=Math.max(1,Math.min(1.6,w*.16));x.beginPath();x.moveTo(cx,Y(c[1]));x.lineTo(cx,Y(c[2]));x.stroke();const y=Y(Math.max(c[0],c[3])),h=Math.max(1.4,Y(Math.min(c[0],c[3]))-y);x.fillRect(cx-bw/2,y,bw,h);x.globalAlpha=.45;const q=c[4]/mv*vh;x.fillRect(cx-bw/2,vb-q,bw,q);x.globalAlpha=1}
 // 이동평균
 x.save();x.beginPath();x.rect(0,top-3,pw,ph+7);x.clip();let lg=[];for(const[m,c]of[[5,C.m5],[20,C.m20],[60,C.m60]]){x.strokeStyle=c;x.lineWidth=1.7;x.beginPath();let on=false,sum=0,cnt=0;for(let k=Math.max(0,s-m+1);k<s+n;k++){sum+=b[k][3];cnt++;if(cnt>m){sum-=b[k-m][3];cnt--}if(cnt===m&&k>=s){const y=Y(sum/m);if(y>top-30&&y<top+ph+30){on?x.lineTo(X(k),y):x.moveTo(X(k),y);on=true}else on=false}}x.stroke();lg.push([m,c])}x.restore();
 if(mp1){x.font='600 12px '+FT;x.textAlign='left';const t='매물 '+mp1[2],q=x.measureText(t).width;x.fillStyle=C.bg;x.globalAlpha=.5;x.fillRect(mp1[0]+2,mp1[1]-8,q+6,16);x.globalAlpha=1;x.fillStyle=C.m20;x.fillText(t,mp1[0]+5,mp1[1]+.5);x.font='13px '+FT}
 // 최고·최저
 x.fillStyle=C.sub;for(const[k,p,d]of[[kh,hi,-9],[kl,lo,10]]){const rt=X(k)>pw/2;x.textAlign=rt?'right':'left';x.fillText((rt?'':'← ')+N(p)+(rt?' →':''),X(k)+(rt?-2:2),Y(p)+d)}
 // 내 평균가, 본전, 손절, 익절 선
 const used=[],line=(p,t,c,ds)=>{if(!p)return;const y=Y(p);if(y<top||y>top+ph)return;x.strokeStyle=c;x.lineWidth=1.5;x.setLineDash(ds);x.beginPath();x.moveTo(0,y);x.lineTo(pw,y);x.stroke();x.setLineDash([]);if(o.big)t+=' '+N(p);x.font='12px '+FT;const tw=x.measureText(t).width+8;let lx=1;for(const u of used)if(Math.abs(u[0]-y)<16&&u[1]>=lx)lx=u[1]+3;used.push([y,lx+tw]);x.fillStyle=C.bg;x.globalAlpha=.84;x.fillRect(lx,y-8,tw,16);x.globalAlpha=1;x.lineWidth=1;x.strokeRect(lx+.5,y-7.5,tw,15);x.fillStyle=c;x.textAlign='left';x.fillText(t,lx+4,y+.5);x.font='13px '+FT};
 line(o.be,'본전',C.sub,[2,3]);line(o.avg,'산 값',C.ink,[6,4]);line(o.stop,'손절',C.dn,[8,3]);line(o.tgt,'익절',C.up,[8,3]);for(const r of o.ords||[])line(r.p,r.b?'예약매수':'예약매도',r.b?C.up:C.dn,[2,4]);
 // 매매 표시
 for(const m of o.marks||[]){if(m.i!==o.i)continue;let k=-1;for(let j=s+n-1;j>=s;j--)if(b[j][5]<=m.a){k=j;break}if(k<0||(k===s+n-1&&off>0))continue;const cx=X(k),y=m.b?Math.min(vb-8,Y(b[k][2])+13):Math.max(top+6,Y(b[k][1])-13),d=m.b?1:-1;x.fillStyle=m.b?C.up:C.dn;x.strokeStyle=C.bg;x.lineWidth=2;x.beginPath();x.moveTo(cx,y-8*d);x.lineTo(cx+7,y+5*d);x.lineTo(cx-7,y+5*d);x.closePath();x.stroke();x.fill()}
 // 현재가 표
 if(!off){const c=b[b.length-1],y=cy,u=o.up;x.strokeStyle=x.fillStyle=u?C.up:C.dn;x.lineWidth=1;x.setLineDash([1,3]);x.beginPath();x.moveTo(0,y);x.lineTo(pw,y);x.stroke();x.setLineDash([]);x.fillRect(pw+1,y-10,ax-1,20);x.fillStyle=C.bg;x.textAlign='left';x.font='600 13px '+FT;x.fillText(N(c[3]),pw+5,y+.5);x.font='13px '+FT;if(o.left){const ly=y+(cd?20:-20);x.fillStyle=C.bg;x.fillRect(pw+1,ly-9,ax-1,18);x.fillStyle=u?C.up:C.dn;x.fillText(o.left,pw+5,ly)}}
 // RSI: 거래량 아래 칸. 70 위(많이 오름)와 30 아래(많이 내림)를 칠한다. 왼쪽 글자를 누르면 접고 편다
 const RS=rh||o.cross>=0?rsiOf(b):null,pick=o.cross>=0&&o.cross<n?s+o.cross:s+n-1;let hit=null;if(rh){const py=H-bot-rh,R=v=>py+(100-v)/100*rh,zone=(v,c)=>{x.save();x.beginPath();v>50?x.rect(0,py,pw,R(v)-py):x.rect(0,R(v),pw,H-bot-R(v));x.clip();x.globalAlpha=.3;x.fillStyle=c;x.beginPath();let f=-1,l=0;for(let k=s;k<s+n;k++)if(RS[k]!==null){if(f<0){f=k;x.moveTo(X(k),R(v))}x.lineTo(X(k),R(RS[k]));l=k}if(f>=0){x.lineTo(X(l),R(v));x.fill()}x.restore()};
  x.strokeStyle=C.line;x.lineWidth=1;x.beginPath();x.moveTo(0,py-3.5);x.lineTo(w0,py-3.5);x.stroke();zone(70,C.up);zone(30,C.dn);x.textAlign='left';for(const v of[70,30]){const y=Math.round(R(v))+.5;x.strokeStyle=C.sub;x.globalAlpha=.55;x.setLineDash([3,3]);x.beginPath();x.moveTo(0,y);x.lineTo(pw,y);x.stroke();x.setLineDash([]);x.globalAlpha=1;x.fillStyle=C.sub;x.fillText(v,pw+5,y)}
  x.strokeStyle=C.rsi;x.lineWidth=1.7;x.beginPath();let on=false;for(let k=s;k<s+n;k++)if(RS[k]!==null){on?x.lineTo(X(k),R(RS[k])):x.moveTo(X(k),R(RS[k]));on=true}x.stroke()}
 if(can){hit=[];const v=rh?RS[pick]:null,a=rh?'RSI '+(v===null?'준비 중':v.toFixed(1)):'RSI 보기',z=rh?'숨기기':'',y=rh?H-bot-rh+9:H-bot-10;x.font='600 12.5px '+FT;const aw=x.measureText(a).width;x.font='12px '+FT;const zw=z?x.measureText(z).width+8:0;x.fillStyle=C.bg;x.globalAlpha=.88;x.fillRect(1,y-9,aw+zw+10,18);x.globalAlpha=1;x.textAlign='left';x.fillStyle=C.sub;if(z)x.fillText(z,aw+14,y+.5);x.fillStyle=C.rsi;x.font='600 12.5px '+FT;x.fillText(a,6,y+.5);if(!rh){x.strokeStyle=C.rsi;x.lineWidth=1;x.strokeRect(1.5,y-9.5,aw+9,18)}hit.push([0,aw+zw+13,y-19,y+19,'rsi']);const bx=aw+zw+15,mt='매물대',mz=mpOn?'숨기기':'보기';x.font='600 12.5px '+FT;const mw=x.measureText(mt).width;x.font='12px '+FT;const nw=x.measureText(mz).width+5;x.fillStyle=C.bg;x.globalAlpha=.88;x.fillRect(bx,y-9,mw+nw+10,18);x.globalAlpha=1;x.fillStyle=C.sub;x.fillText(mz,bx+5+mw+5,y+.5);x.fillStyle=C.m20;x.font='600 12.5px '+FT;x.fillText(mt,bx+5,y+.5);if(!mpOn){x.strokeStyle=C.m20;x.lineWidth=1;x.strokeRect(bx+.5,y-9.5,mw+nw+9,18)}x.font='13px '+FT;hit.push([bx-2,bx+mw+nw+20,y-19,y+19,'mp'])}
 // 위 글자 줄
 x.textAlign='left';let tx=4;if(o.cross>=0&&o.cross<n){const k=s+o.cross,c=b[k],p=k?b[k-1][3]:c[0];x.strokeStyle=C.ink;x.lineWidth=1;x.setLineDash([3,3]);x.beginPath();x.moveTo(X(k),top);x.lineTo(X(k),H-bot);x.stroke();x.setLineDash([]);
   const L=[barLabel(o.tf,c[5],o.g)+'  '+N(c[3])+' ('+(c[3]>=p?'+':'')+((c[3]/p-1)*100).toFixed(2)+'%)','시 '+N(c[0])+'  고 '+N(c[1])+'  저 '+N(c[2]),'거래 '+vol(c[4])+(RS&&RS[k]!==null?'  RSI '+RS[k].toFixed(1):'')],bwid=Math.max(...L.map(t=>x.measureText(t).width))+14,bx=X(k)>pw/2?2:pw-bwid-2;x.fillStyle=C.bg;x.fillRect(bx,top,bwid,62);x.strokeStyle=C.ink;x.strokeRect(bx+.5,top+.5,bwid,61);x.fillStyle=C.ink;L.forEach((t,j)=>x.fillText(t,bx+7,top+12+j*19))}
 for(const[m,c]of lg){x.fillStyle=c;x.fillText(m+'선',tx,13);tx+=x.measureText(m+'선').width+10}const al=align(b);x.fillStyle=al>0?C.up:al<0?C.dn:C.sub;x.font='600 13px '+FT;x.fillText(al>0?'정배열':al<0?'역배열':'섞임',tx,13);x.font='13px '+FT;
 return{w,s,n,len:b.length,pw,hit}}
// 끌어서 옆으로 보기, 눌러서 봉 하나 자세히 보기
function chartTouch(cv,V,redraw){let x0=0,o0=0,mv=false,dn=false;const gx=e=>V.rot?e.clientY:e.clientX,lx=e=>{const r=cv.getBoundingClientRect();return V.rot?e.clientY-r.top:e.clientX-r.left},ly=e=>{const r=cv.getBoundingClientRect();return V.rot?r.right-e.clientX:e.clientY-r.top};cv.onpointerdown=e=>{dn=true;mv=false;x0=gx(e);o0=V.off;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!dn||!V.L)return;const dx=gx(e)-x0;if(Math.abs(dx)>7)mv=true;if(mv){V.off=Math.max(0,Math.min(V.L.len-V.L.n,o0+Math.round(dx/V.L.w)));V.cross=-1;redraw()}};
 cv.onpointerup=e=>{dn=false;if(mv||!V.L)return;const q=(V.L.hit||[]).find(q=>lx(e)>=q[0]&&lx(e)<q[1]&&ly(e)>q[2]&&ly(e)<q[3]);if(q){const r=q[4]==='rsi',v=r?(rsiOn=!rsiOn):(mpOn=!mpOn);try{localStorage.setItem(r?'seed-rsi-v1':'seed-mp-v1',v?'1':'0')}catch{}return redraw()}const k=Math.floor((lx(e)-2)/V.L.w);V.cross=V.cross===k||k<0||k>=V.L.n?-1:k;redraw()};cv.onpointercancel=()=>dn=false}
const zoomN=(V,W,z)=>{V.z=Math.max(.45,Math.min(3,(V.z||1)*z));return fitN(V,W)},fitN=(V,W)=>V.n=Math.max(18,Math.round((W-58)/6.4*(V.z||1)));
const tabsHTML=(sel)=>TFS.map(([l,k])=>`<button data-tf="${k}" aria-pressed="${k===sel}">${l}<i></i></button>`).join('');
function paintTabs(el,i,g,t){el.querySelectorAll('[data-tf]').forEach(b=>{const k=isNaN(+b.dataset.tf)?b.dataset.tf:+b.dataset.tf,a=align(bars(i,k,g,t)),c=a>0?'u':a<0?'d':'';const e=b.lastChild;if(e.className!==c){e.className=c;b.title=a>0?'정배열':a<0?'역배열':'섞임'}})}
