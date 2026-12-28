// 국장과 미장. 실시간 장의 종목 0~5는 국장, 6~11은 미장이다. 장이 열리는 시간에만 값이 움직이고 사고팔 수 있다 (모두 한국 시각)
// 국장: 넥스트레이드 프리 08:00~08:50, 거래소 정규장 09:00~15:30, 애프터 15:40(넥스트레이드)·16:00(거래소)~20:00
// 미장: 2026-12-07부터 23시간 거래. 겨울 기준 낮 거래 11:00, 프리 18:00, 정규장 23:30, 애프터 06:00~10:00. 서머타임이면 한 시간씩 이르다
const mkOf=i=>i<6?'k':'u',ymd=(y,m,d)=>Date.UTC(y,m-1,d)/DAY;
// 국장은 이날 밤 8시까지 예전처럼 24시간 움직이고, 그 뒤부터 여는 시간을 따른다. 이미 사고판 기록과 차트를 바꾸지 않으려고 날을 박아 둔다
const KC=WL.g(ymd(2026,12,28)),KT=1200;
const KOFF=new Set([[2026,12,31],[2027,1,1],[2027,2,8],[2027,2,9],[2027,3,1],[2027,5,3],[2027,5,5],[2027,5,13],[2027,7,19],[2027,8,16],[2027,9,14],[2027,9,15],[2027,9,16],[2027,10,4],[2027,10,11],[2027,12,27],[2027,12,31]].map(a=>ymd(...a)));
const UOFF=new Set([[2026,12,25],[2027,1,1],[2027,1,18],[2027,2,15],[2027,3,26],[2027,5,31],[2027,6,18],[2027,7,5],[2027,9,6],[2027,11,25],[2027,12,24]].map(a=>ymd(...a)));
const wdN=n=>(n+3)%7,sumr=n=>{const y=new Date(n*DAY).getUTCFullYear(),a=ymd(y,3,8),b=ymd(y,11,1);return n>=a+(6-wdN(a))&&n<b+(6-wdN(b))},trd=(mk,n)=>wdN(n)<5&&!(mk==='k'?KOFF:UOFF).has(n);
const KN={k:{pre:'프리마켓',reg:'정규장',aft:'애프터마켓',all:'열림'},u:{day:'낮 거래',pre:'프리마켓',reg:'정규장',aft:'애프터마켓'}},UW=[[660,1080,'day'],[1080,1410,'pre'],[1410,1800,'reg'],[1800,2040,'aft']];
// 그날(한국 날짜) 열려 있는 시간들: {a,b} 0시부터의 분, k 이름, s 시작 분(전날 밤이면 음수), e 끝 분(1440이 넘으면 다음 날)
const SEG=new Map();function segs(mk,g){const key=mk+g;let o=SEG.get(key);if(o)return o;const n=WL.dn(g);o=[];const add=(a,b,k,s=a,e=b)=>{if(b>a)o.push({a,b,k,s,e})};
 if(mk==='k'){if(g<KC)add(0,1440,'all');else if(g===KC){add(0,480,'all');add(480,540,'pre');add(540,935,'reg',540,930);add(935,KT,'aft')}else if(trd('k',n)){const ny=n===ymd(2027,1,4);if(!ny)add(480,530,'pre');add(ny?600:540,930,'reg');add(940,1200,'aft')}}
 else for(const d of[-1,0])if(trd('u',n+d)){const z=d*1440-(sumr(n+d)?60:0);for(const[a,b,k]of UW)add(Math.max(0,a+z),Math.min(1440,b+z),k,a+z,b+z)}
 SEG.set(key,o);return o}
const isRaw=(mk,g)=>mk==='k'&&g<=KC,shut=(i,g)=>W===WL&&!segs(mkOf(i),g).length,segAt=(mk,g,m)=>segs(mk,g).find(x=>x.a<=m&&m<=x.b&&!(m===x.b&&segs(mk,g).some(y=>y.a===m)))||null;
// 정규장에 움직임을 몰아 준다. 여는 30분이 가장 바쁘고, 프리·애프터·낮 거래는 조용하다
const SW={k:{pre:.35,aft:.28},u:{day:.05,pre:.15,aft:.12}},wgt=(mk,x,m)=>{if(x.k!=='reg')return SW[mk][x.k];const s=m-x.s,e=x.e-m;return s<10?3:s<30?1.9:e<=15?1.5:s>150&&s<270?.8:1};
// 원래 하루 길이로 만든 움직임을 열린 시간 안으로 옮기는 자. U[t]는 이 칸까지 흘러간 원래 칸
const WRP=new Map();function warp(mk,g){if(W!==WL||isRaw(mk,g))return null;const key=mk+g;let U=WRP.get(key);if(U)return U;const L=segs(mk,g),n=WL.ns,w=new Float64Array(n+1);for(const x of L)for(let t=x.a*SUB;t<x.b*SUB;t++)w[t+1]=wgt(mk,x,t/SUB);for(let t=0;t<n;t++)w[t+1]+=w[t];U=new Int32Array(n+1);if(w[n])for(let t=1;t<=n;t++)U[t]=Math.round(w[t]/w[n]*n);if(WRP.size>90)WRP.clear();WRP.set(key,U);return U}
const unwarp=(U,x)=>{let a=0,b=U.length-1;while(a<b){const c=(a+b)>>1;U[c]>=x?b=c:a=c+1}return a};
function warpPath(q,U,c){const n=U.length-1,p=new Float64Array(n+1),v=new Float64Array(n);if(!U[n]){p.fill(c[3]);return{p,v}}let iH=0,iL=0;for(let k=1;k<=n;k++){if(!iH&&q.p[k]===c[1])iH=k;if(!iL&&q.p[k]===c[2])iL=k}p[0]=q.p[0];
 for(let t=0;t<n;t++){const a=U[t],b=U[t+1];let s=0;for(let k=a;k<b;k++)s+=q.v[k];v[t]=s;p[t+1]=b===n?c[3]:iH>a&&iH<=b?c[1]:iL>a&&iL<=b?c[2]:q.p[b]}return{p,v}}
// 쉬는 날에는 값이 그대로다. 그 뒤 날들은 이어지는 값에 맞춘다
function fixDays(){const T=KT*SUB;M.stocks.forEach((s,i)=>{const mk=mkOf(i),A=s.all;let f=1,np,po,g0;if(mk==='k'){const c=A[KC].slice(),q=path(i,KC);let h=q.p[0],l=h,v=0;for(let k=0;k<=T;k++){const x=q.p[k];if(x>h)h=x;if(x<l)l=x;if(k<T)v+=q.v[k]}s.k0=c;po=c[3];np=q.p[T];f=np/po;A[KC]=[c[0],h,l,np,v];g0=KC+1}else{g0=1;np=po=A[0][3]}
  for(let g=g0;g<A.length;g++){const c=A[g],e=c[3];if(!segs(mk,g).length){f*=po/e;A[g]=[np,np,np,np,0]}else A[g]=[np,snap(c[1]*f),snap(c[2]*f),snap(e*f),c[4]];po=e;np=A[g][3]}
  s.news=s.news.filter(n=>segs(mk,M.H+n.d).length)});flat();for(const k of[...cache.keys()])if(k[0]!=='k')cache.delete(k)}
// 화면에 보이는 뉴스 시각. 원래 칸을 열린 시간으로 옮긴다
function evtAt(i,d){const e=evt(i,d);if(!e||!e.t||W!==WL)return e;const g=M.H+d,U=warp(mkOf(i),g);if(!U)return mkOf(i)==='k'&&g===KC&&e.t+e.w>KT*SUB?null:e;const a=Math.floor(unwarp(U,e.t)/SUB)*SUB,b=Math.ceil(unwarp(U,Math.min(U.length-1,e.t+e.w))/SUB)*SUB;return{...e,t:a,w:Math.max(SUB,b-a)}}
// 미장은 한국의 밤 12시에 날이 바뀌지 않는다. 바로 앞 정규장이 끝난 값과 견준다
function usRef(g,t){const n=WL.dn(g),sh=k=>sumr(k)?60:0;let D=t/SUB<600-sh(n-1)?n-1:n;while(!trd('u',D))D--;let E=D-1;while(!trd('u',E))E--;return[WL.g(E+1),(360-sh(E))*SUB]}
const usPv=(i,g,t)=>{const[a,b]=usRef(g,t);return path(i,a).p[b]};
// 지수가 얼마나 움직였나(로그)
const idxAt=(mk,g,t)=>{const d=g-M.H,U=warp(mk,g);if(!U)return mktPath(d)[g===KC?Math.min(t,KT*SUB):t];return segs(mk,g).length?mktPath(d,1)[U[t]]:0},idxOf=(mk,g,t)=>{if(mk==='k')return idxAt('k',g,t);const[a,b]=usRef(g,t);let s=0;for(let k=a;k<g;k++)s+=idxAt('u',k,NS);return s+idxAt('u',g,t)-idxAt('u',a,b)};
// 다음에 열리는 때. 지금 열려 있으면 null
const hm=m=>{m=(m%1440+1440)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function nextOpen(mk,g,m){for(let k=0;k<14;k++){const x=segs(mk,g+k).find(x=>k||x.a>m);if(x)return{d:k,g:g+k,m:x.a,k:x.k}}return null}
const Sess={at:(mk,g,m)=>{const x=segAt(mk,g,m);if(x)return{on:1,k:x.k,n:KN[mk][x.k],e:hm(x.e),t:`${KN[mk][x.k]} ${hm(x.e)}까지`,m:`${{reg:'정규',pre:'프리',aft:'애프터',day:'낮',all:''}[x.k]} ~${hm(x.e)}`};const o=nextOpen(mk,g,m);return{on:0,n:'닫힘',t:o?`${o.d===0?'':o.d===1?'내일 ':WD[W.wd(o.g)]+'요일 '}${hm(o.m)}에 열려요`:'쉬는 중',m:o?`${o.d<2?'':WD[W.wd(o.g)]+' '}${hm(o.m)} 열림`:'쉬는 중'}},
 // 하루 띠. 0시부터 24시까지, 지금 시각에 바늘을 세운다
 bar:(mk,g,m)=>{const C={reg:'var(--main)',pre:'#f0b85a',aft:'#f0b85a',day:'#e3d3a8',all:'var(--main)'},X=v=>8+v/1440*304,L=segs(mk,g);return`<svg class="ssb" viewBox="0 0 320 52" role="img" aria-label="${mk==='k'?'국장':'미장'} 하루 시간표"><rect x="8" y="10" width="304" height="20" rx="6" fill="var(--line)"/>${L.map(x=>`<rect x="${X(x.a).toFixed(1)}" y="10" width="${(X(x.b)-X(x.a)-.8).toFixed(1)}" height="20" rx="4" fill="${C[x.k]}"/>`).join('')}${[0,6,12,18,24].map(h=>`<text x="${X(h*60)}" y="47" text-anchor="${h?h===24?'end':'middle':'start'}" font-size="12" fill="var(--sub)">${h}시</text>`).join('')}<path d="M${X(m).toFixed(1)} 4V34" stroke="var(--ink)" stroke-width="2.600" stroke-linecap="round"/></svg>`},
 // 시간표. 다음에 열리는 보통 날을 기준으로 적는다
 table(){const n=Day.nowK(),g=n.g,m=n.s/60,su=sumr(WL.dn(g)),z=su?60:0,row=(c,a,b,t,s)=>`<li><i style="background:${c}"></i><b>${hm(a)}~${hm(b)}</b><span>${t}<small>${s}</small></span></li>`,st=mk=>{const s=Sess.at(mk,g,m);return`<em class="${s.on?'on':''}">${s.on?'열림':'닫힘'}</em>${s.t}`},P='#f0b85a',R='var(--main)';
  return`<div class="sst"><h3>국장 <small>${st('k')}</small></h3>${Sess.bar('k',g,m)}<ul>${row(P,480,530,'프리마켓','넥스트레이드만 열려요')}${row(R,540,930,'정규장','가장 많이 사고팔아요')}${row(P,940,1200,'애프터마켓','거래소는 16:00부터예요')}</ul>
  <h3>미장 <small>${st('u')}</small></h3>${Sess.bar('u',g,m)}<ul>${row('#e3d3a8',660-z,1080-z,'낮 거래','사람이 적어 값이 튀어요')}${row(P,1080-z,1410-z,'프리마켓','실적 발표가 자주 나와요')}${row(R,1410-z,1800-z,'정규장','가장 많이 사고팔아요')}${row(P,1800-z,2040-z,'애프터마켓','미국 장이 끝난 뒤예요')}</ul>
  <p class="sub">한국 시각이에요. 지금은 미국 ${su?'서머타임이라 겨울보다 한 시간 일러요':'겨울 시간이고, 3월 둘째 일요일부터 한 시간씩 일러져요'}. 주말과 각 나라 공휴일에는 쉬어요. 증권사와 종목에 따라 못 사는 시간이 있어요.</p></div>`},
 sheet(){Day.hold(1);open(`<h2>장이 열리는 시간</h2>${Sess.table()}<button id="ok" class="main">닫기</button>`);$('ok').onclick=close}};
