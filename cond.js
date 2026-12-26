// 더한 조건. 기본 손절·익절선 말고도 여러 조건을 걸고, 하나라도 맞으면 저절로 판다
// c: {x:'s' 손절|'t' 익절, k 종류, v 숫자, f 봉(분 또는 'd'), n 선이나 날수, b 봉 수, h 1이면 절반, a [같이 맞아야 할 조건들 {k,v,f,n,b}]}
const CD0=(()=>{const F={1:'1분봉',5:'5분봉',15:'15분봉',60:'60분봉',d:'일봉'},pc=v=>(+v)+'%',mi=v=>v<60?v+'분':v<1440?v/60+'시간':v/1440+'일';
// d 처음 값, o 고를 것 [이름, 칸, [값, 글자]...], t 한 줄 이름, w 풀이
const K={
 pct:{n:'몇 % 도달',d:{v:3},st:['v','%'],t:c=>`산 값보다 ${c.x==='s'?'-':'+'}${pc(c.v)}`,w:c=>`산 값에서 ${pc(c.v)} ${c.x==='s'?'내리면':'오르면'} 팔아요.`},
 trail:{n:'고점 대비',d:{v:2},st:['v','%'],t:c=>`산 뒤 고점에서 -${pc(c.v)}`,w:c=>`산 뒤 가장 높았던 값에서 ${pc(c.v)} 내려오면 팔아요.`},
 ma:{n:'이평선 깨짐',d:{f:5,n:20,b:3},o:[['어느 봉','f'],['어느 선','n',[5,'5선'],[20,'20선'],[60,'60선']],['몇 봉','b',[1,'1봉'],[3,'3봉'],[6,'6봉']]],t:c=>`${F[c.f]} ${c.n}선 아래 ${c.b}봉`,w:c=>`${F[c.f]}이 ${c.n}선 아래에서 ${c.b}개 이어 끝나면 팔아요.`},
 dc:{n:'데드크로스',d:{f:5},o:[['어느 봉','f']],t:c=>`${F[c.f]} 데드크로스`,w:c=>`${F[c.f]}에서 5선이 20선 아래로 내려가면 팔아요.`},
 rev:{n:'역배열',d:{f:5},o:[['어느 봉','f']],t:c=>`${F[c.f]} 역배열로 바뀜`,w:c=>`${F[c.f]}의 이평선이 위에서부터 60·20·5 순서로 바뀌는 순간 팔아요. 살 때 이미 역배열이면, 한 번 풀렸다가 다시 바뀔 때예요.`},
 vol:{n:'거래량 음봉',d:{f:5,v:3},o:[['어느 봉','f'],['몇 배','v',[2,'2배'],[3,'3배'],[5,'5배']]],t:c=>`${F[c.f]} 거래량 ${c.v}배 음봉`,w:c=>`앞선 20봉 평균보다 거래량이 ${c.v}배 넘게 터지면서 내린 채 끝난 ${F[c.f]}이 나오면 팔아요.`},
 bb:{n:'밴드 닿음',d:{f:5,v:2},o:[['어느 봉','f'],['어느 선','v',[1,'1차선'],[2,'2차선']]],t:c=>`${F[c.f]} ${c.x==='s'?'아래 ':''}${c.v}차선 닿음`,w:c=>`볼린저밴드(20)의 ${c.x==='s'?'아래쪽 ':'위쪽 '}${c.v}차선에 값이 닿는 순간 팔아요. 선은 마지막으로 끝난 ${F[c.f]}에서 재요.`},
 lo:{n:'저점 깨짐',d:{n:5},o:[['며칠','n',[1,'어제'],[5,'5일'],[10,'10일'],[20,'20일']]],t:c=>`${c.n===1?'어제':'최근 '+c.n+'일'} 저점 깨짐`,w:c=>`${c.n===1?'어제':'최근 '+c.n+'일의'} 최저가 아래로 내려가면 팔아요. 오늘 저점은 넣지 않아요.`},
 time:{n:'시간 지나면',d:{v:60},o:[['얼마나','v',[10,'10분'],[30,'30분'],[60,'1시간'],[240,'4시간'],[1440,'1일']]],t:c=>`${mi(c.v)} 지나도 ${c.x==='s'?'본전 아래':'본전 위'}`,w:c=>`산 지 ${mi(c.v)} 뒤에 ${c.x==='s'?'본전 아래면':'본전 위면'} 팔아요.`}};
const TF=[[1,'1분'],[5,'5분'],[15,'15분'],[60,'60분'],['d','일봉']];
// 묶음 조건에서는 '바뀌는 순간'이 아니라 '지금 그런 상태인지'를 본다
const J={bb:c=>`${F[c.f]}의 ${c.x==='s'?'아래':'위'} ${c.v}차선에 닿아 있기`,pct:c=>`산 값보다 ${pc(c.v)} 넘게 ${c.x==='s'?'내려가 있기':'올라 있기'}`,trail:c=>`산 뒤 고점보다 ${pc(c.v)} 넘게 내려와 있기`,ma:c=>`마지막으로 끝난 ${F[c.f]}까지 ${c.b}개 이어서 ${c.n}선 아래`,dc:c=>`${F[c.f]}에서 5선이 20선 아래`,rev:c=>`${F[c.f]}의 이평선이 위에서부터 60·20·5 순서`,vol:c=>`최근 ${F[c.f]} 3개 안에, 앞선 20봉 평균의 ${c.v}배 넘게 터진 음봉이 있기`,lo:c=>`${c.n===1?'어제':'최근 '+c.n+'일'} 최저가 아래`,time:c=>`산 지 ${mi(c.v)} 넘고 ${c.x==='s'?'본전 아래':'본전 위'}`};
const JT={dc:c=>`${F[c.f]} 5선이 20선 아래`,rev:c=>`${F[c.f]} 역배열`},parts=c=>[c,...(c.a||[]).map(q=>({...q,x:c.x}))],multi=c=>!!(c.a&&c.a.length);
const name=c=>multi(c)?parts(c).map(q=>(JT[q.k]||K[q.k].t)(q)).join(' + '):K[c.k].t(c),full=c=>`${name(c)} → ${c.h?'절반':'전부'}`,key=l=>JSON.stringify(l||[]);
const fresh=(x,k)=>({x,k,...K[k].d,h:x==='t'?1:0});
// 지금 막 조건이 맞았는지. e:{p 지금 값, q 바로 앞 값, t 칸, day 하루 끝인지, avg, be, hi, el 산 뒤 분, low(n), bars(f)}
const bbh=(c,e)=>{const{b}=e.last(c.f),q=bbAt(b,b.length-1);return!!q&&(c.x==='s'?e.p<=q[0]-c.v*q[1]:e.p>=q[0]+c.v*q[1])};
function hit(c,e){if(c.x==='t'&&c.k!=='bb'&&e.p<=e.be)return false;if(multi(c))return both(c,e);const bar=f=>f==='d'?e.day:e.t>0&&e.t%(f*SUB)===0;
 if(c.k==='pct')return c.x==='s'?e.p<=e.avg*(1-c.v/100):e.p>=e.avg*(1+c.v/100);if(c.k==='trail')return e.p<=e.hi*(1-c.v/100);
 if(c.k==='bb')return bbh(c,e);if(c.k==='time')return e.el>=c.v&&(c.x==='s'?e.p<e.be:true);if(c.k==='lo'){const m=e.low(c.n);return e.p<m&&(e.q===null||e.q>=m)}
 if(!bar(c.f)||e.el<1)return false;const b=e.bars(c.f),z=b.length-1;
 if(c.k==='ma'){for(let j=0;j<c.b;j++){const m=avgAt(b,c.n,z-j);if(m===null||b[z-j][3]>=m)return false}return true}
 if(c.k==='dc'){const a=avgAt(b,5),d=avgAt(b,20),a1=avgAt(b,5,z-1),d1=avgAt(b,20,z-1);return d1!==null&&a<d&&a1>=d1}
 if(c.k==='rev')return align(b)===-1&&align(b.slice(0,-1))!==-1;
 if(c.k==='vol'){if(z<20||b[z][3]>=b[z][0])return false;let s=0;for(let j=1;j<=20;j++)s+=b[z-j][4];return b[z][4]>=s/20*c.v}return false}
// 묶음: 모두 맞으면 판다. 살 때(또는 넣을 때) 이미 다 맞아 있었으면, 한 번 풀렸다가 다시 맞을 때부터
function now(c,e){if(c.k==='pct')return c.x==='s'?e.p<=e.avg*(1-c.v/100):e.p>=e.avg*(1+c.v/100);if(c.k==='trail')return e.p<=e.hi*(1-c.v/100);
 if(c.k==='bb')return bbh(c,e);if(c.k==='time')return e.el>=c.v&&(c.x==='s'?e.p<e.be:true);if(c.k==='lo')return e.p<e.low(c.n);
 const{b,T}=e.last(c.f),z=b.length-1;if(c.k==='ma'){for(let j=0;j<c.b;j++){const m=avgAt(b,c.n,z-j);if(m===null||b[z-j][3]>=m)return false}return true}
 if(c.k==='dc'){const d=avgAt(b,20);return d!==null&&avgAt(b,5)<d}if(c.k==='rev')return align(b)===-1;
 const w=c.f==='d'?NS:c.f*SUB;for(let j=0;j<3;j++){const y=z-j;if(y<20||T-j*w<=e.t0)break;if(b[y][3]>=b[y][0])continue;let s=0;for(let k=1;k<=20;k++)s+=b[y-k][4];if(b[y][4]>=s/20*c.v)return true}return false}
const COST={bb:1,pct:0,trail:0,time:0,lo:1,vol:3,ma:2,dc:2,rev:2};
function both(c,e){const k=full(c),ok=parts(c).sort((a,b)=>COST[a.k]-COST[b.k]).every(q=>now(q,e));if(!ok){e.arm[k]=1;return false}return!!e.arm[k]}
return{K,J,TF,name,full,key,fresh,hit,now,multi,parts}})();
