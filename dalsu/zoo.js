/* 달수네 그림체: '시드를 지켜라'의 그림 도구에 식구를 더했다 */
const ZOO=(()=>{// 달수네 그림. 머리는 크고 몸은 작다. 눈은 점 두 개, 표정은 단순하게. 성격은 옷과 소품이 말해 준다. 움직임은 여러 장을 번갈아 넘긴다
// f는 몇 번째 장인지. 같은 자세라도 장마다 손발과 선이 조금씩 달라진다
const K='#2b211e',LW=2.7;let uid=0;const GD=[],ORG='#ffb074';
const rg=(id,a,b,c,x=.4,y=.24,r=.84,m=.44)=>(GD.push(`<radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}"><stop stop-color="${a}"/><stop offset="${m}" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`),`url(#${id})`);
const lg=(id,a,b)=>(GD.push(`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`),`url(#${id})`);
// 손으로 그은 듯 흔들리는 선. 장마다 다른 씨앗을 쓴다
[3,11,27,42].forEach((s,i)=>GD.push(`<filter id="ink${i}" x="-.1" y="-.1" width="1.2" height="1.2"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="${s}" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="1" seed="${s+5}" result="c"/><feDisplacementMap in="b" in2="c" scale=".8" xChannelSelector="G" yChannelSelector="R"/></filter>`));
const ink=(c,f=0)=>`<g filter="url(#ink${f%4})">${c}</g>`;
const WH='#fff',SO='#fbf5ee',VE='#f27d64',LF='#86cf6c',YE='#ffd566',GN='#7cc596';
GD.push('<radialGradient id="gw"><stop stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>');
const n1=x=>+x.toFixed(1);
const ln=(d,w=1.8,c=K,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const sh=(d,f,w=LW,c=K)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const pt=(d,f,o)=>`<path d="${d}" fill="${f}"${o?` opacity="${o}"`:''}/>`;
const el=(x,y,rx,ry,f,w=0,r=0,o=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}${r?` transform="rotate(${r} ${x} ${y})"`:''}${o?` opacity="${o}"`:''}/>`;
const at=(x,y,s,c,r=0,fx=1)=>`<g transform="translate(${n1(x)} ${n1(y)})${r?` rotate(${n1(r)})`:''} scale(${s*fx} ${s})">${c}</g>`;
const circ=(x,y,r,q=r)=>`M${n1(x-r)} ${y}a${r} ${q} 0 1 0 ${2*r} 0a${r} ${q} 0 1 0 ${-2*r} 0Z`;
const clip=(d,c)=>`<clipPath id="k${++uid}"><path d="${d}"/></clipPath><g clip-path="url(#k${uid})">${c}</g>`;
const rc0=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
// ── 덩어리 ── 여러 모양을 한 겹의 겉선으로 녹여 붙인다. 이어진 자리에 선이 생기지 않는다
// 모양: 'd' 경로 / [x,y,rx,ry,각도] 타원 / {s:굵기,d} 두꺼운 선(팔다리) / t 옮기기 / f 다른 색
const E=(x,y,a,b=a,r=0)=>[x,y,a,b,r];
const uni=(a,f,w=LW,c=K)=>{const q=(o,k)=>{const X=typeof o==='string'?{d:o}:Array.isArray(o)?{e:o}:o,z=X.s?`fill="none" stroke="${k?X.f||f:c}" stroke-width="${n1(k?X.s:X.s+2*w)}" stroke-linecap="round" stroke-linejoin="round"`:k?`fill="${X.f||f}"`:`fill="${c}" stroke="${c}" stroke-width="${w*2}" stroke-linejoin="round"`,e=X.e;
 const b=X.d?`<path d="${X.d}" ${z}/>`:`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${n1(e[2])}" ry="${n1(e[3]===undefined?e[2]:e[3])}"${e[4]?` transform="rotate(${e[4]} ${e[0]} ${e[1]})"`:''} ${z}/>`;const u=k&&X.sl?cuff(X.d,X.s,X.sl):'';return X.t?`<g transform="${X.t}">${b}${u}</g>`:b+u};return a.map(o=>q(o,0)).join('')+a.map(o=>q(o,1)).join('')};
// 소매: 팔의 앞쪽 3분의 2를 옷 색으로 덮고 끝에 소맷단 선을 남긴다
const cuff=(d,w,c)=>[[K,w+2*LW,70],[c,w,64]].map(([q,t,n])=>`<path d="${d}" fill="none" stroke="${q}" stroke-width="${n1(t)}" pathLength="100" stroke-dasharray="${n} 200"/>`).join('');
const hv=d=>{let x=0,y=0;return/[HV]/.test(d)?d.replace(/([MLCQTSZHV])([^MLCQTSZHV]*)/g,(_,c,a)=>{const n=a.match(/-?\d*\.?\d+/g)||[],e=n.length;if(c==='H'){x=n[e-1];return`L${x} ${y}`}if(c==='V'){y=n[e-1];return`L${x} ${y}`}if(e){x=n[e-2];y=n[e-1]}return c+a}):d};
// 등뼈: 곧게 그린 모양을 휘고 늘인다. lean 기울기, bend 휨(도), sq 위아래 늘어남
const rig=(o={},H=118)=>{const l=(o.lean||0)/57.3,b=(o.bend||0)/57.3,sy=o.sq||1,sx=1/Math.sqrt(sy),N=20,S=[[0,0]];for(let i=0;i<N+8;i++){const a=l+b*Math.min(1,(i+.5)/N);S.push([S[i][0]+Math.sin(a)*H/N*sy,S[i][1]-Math.cos(a)*H/N*sy])}
 const R=(x,y)=>{const t=Math.max(0,-y/H),k=Math.min(N+7,Math.floor(t*N)),f=t*N-k,a=l+b*Math.min(1,t),p=S[k],q=S[k+1],d=y>0?y:0;return[p[0]+(q[0]-p[0])*f+x*sx*Math.cos(a)-d*Math.sin(l),p[1]+(q[1]-p[1])*f+x*sx*Math.sin(a)+d*Math.cos(l)]};
 R.a=y=>(l+b*Math.min(1,Math.max(0,-y/H)))*57.3;R.d=d=>hv(d).replace(/(-?\d*\.?\d+)[ ,]?(-?\d*\.?\d+)/g,(_,x,y)=>R(+x,+y).map(n1).join(' ')+' ');R.t=(x,y,r=0)=>{const p=R(x,y);return`translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(R.a(y)+r)})`};R.g=(x,y,c,r=0)=>`<g transform="${R.t(x,y,r)}">${c}</g>`;return R};
// 몸 앞으로 오는 팔. 어깨 쪽 끝은 목도리나 머리 아래로 숨는다
const limb=(d,w,f,sl)=>ln(d,w+2*LW)+ln(d,w,f)+(sl?cuff(d,w,sl):''),limb0=(d,w,f,sl)=>{const s=d.match(/-?\d*\.?\d+/g);return limb(d,w,f,sl)+el(+s[0],+s[1],n1(w/2+LW-.2),n1(w/2+LW-.2),sl||f)};
// ── 얼굴 ── 점 눈 두 개. m 표정, o:{g 눈 사이, dx,dy 눈길}
const RED='#e8574a',PINK='#ff9d8c';
const dot=(x,y=0,a=3,b=4.2)=>el(n1(x),n1(y),a,b,K),goo=(x,r,p)=>`<circle cx="${n1(x)}" cy="-1" r="${r}" fill="#fff" stroke="${K}" stroke-width="2.4"/>`+(p?el(n1(x),-1,2.3,2.6,K):'');
function eyes(m,o={}){const g=o.g||13,dx=o.dx,two=f=>f(-g,-1)+f(g,1),arc=h=>two(x=>ln(`M${n1(x-5)} ${h<0?2:-1}Q${x} ${(h<0?2:-1)+h} ${n1(x+5)} ${h<0?2:-1}`,2.6)),half=s=>two(x=>pt(`M${n1(x-4.400+s)}-1.500H${n1(x+4.400+s)}Q${n1(x+4.200+s)} 4.400 ${n1(x+s)} 4.400T${n1(x-4.400+s)}-1.500Z`,K)+ln(`M${n1(x-5.600)}-1.800H${n1(x+5.600)}`,2.3)),br=(a,b,y=-10,w=2.4)=>two((x,i)=>ln(`M${n1(x-5)} ${n1(y+(i>0?b:a))}L${n1(x+5)} ${n1(y+(i>0?a:b))}`,w)),xx=two(x=>ln(`M${n1(x-3.800)}-3.800l7.600 7.600M${n1(x+3.800)}-3.800l-7.600 7.600`,2.600));
 return({ok:two(x=>dot(x+(dx||0),o.dy||0)),down:two(x=>dot(x+(dx||0),1.6,3,3.9))+br(-.8,.8,-8.5,2.2),side:two(x=>dot(x+(dx===undefined?4:dx))),blank:two(x=>dot(x,0,2.200,2.600)),joy:arc(-9),zz:arc(6),grin:ln(`M${-g-5} 2Q${-g}-7 ${-g+5} 2`,2.600)+dot(g),sad:two(x=>dot(x,1.500))+br(3,-1.500,-9),cry:ln(`M${-g-5}-4.500L${-g+3.500} 0L${-g-5} 4.500M${g+5}-4.500L${g-3.500} 0L${g+5} 4.500`,2.600),wow:goo(-g*.78,9.500,1)+goo(g*.78,9.500,1),dead:xx,mad:two(x=>dot(x,1.500))+br(-3,2,-8,3),smug:half(2),star:two(x=>dot(x,0,5.600,7.400)+pt(`M${n1(x-1.200)}-5.500q.6 2.800 3.200 3.200-2.600.5-3.200 3.200-.6-2.700-3.200-3.200 2.600-.4 3.200-3.200Z`,'#fff')+el(n1(x+1.800),3.400,1.300,1.300,'#fff')),nerv:two(x=>dot(x,1,2.300,2.800))+br(2.500,-1.500,-9,2.200)})[m]||two(x=>dot(x+(dx||0),o.dy||0))}
const mouth=(m,s=1)=>at(0,0,s,({joy:`<path d="M-6.500 0Q0 2.500 6.500 0 6.500 10 0 10T-6.500 0Z" fill="${RED}" stroke="${K}" stroke-width="2.100" stroke-linejoin="round"/>`+pt('M-3.500 7.500Q0 4.500 3.500 7.500 2 9 0 9T-3.500 7.500Z','#ffb0a4'),star:`<path d="M-5.500 0H5.500Q5.500 8 0 8T-5.500 0Z" fill="${RED}" stroke="${K}" stroke-width="2.100" stroke-linejoin="round"/>`,grin:ln('M-5.500 1Q0 5.500 6.500-.5',2.200)+ln('M5-1.500l3 1.500',2),sad:ln('M-4 4Q0-.5 4 4',2.200),cry:`<path d="M-7 7Q-7 0 0 0T7 7Q3.500 4.500 0 7T-7 7Z" fill="${RED}" stroke="${K}" stroke-width="2.100" stroke-linejoin="round"/>`,wow:`<ellipse cy="5" rx="4" ry="5.500" fill="${RED}" stroke="${K}" stroke-width="2.100"/>`,dead:ln('M-6 3q1.500-3 3 0t3 0 3 0 3 0',2.100),mad:`<path d="M-6 1H6V6.500H-6Z" fill="#fff" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`+ln('M-2 1V6.500M2 1V6.500',1.600),blank:ln('M-4 3H4',2.200),side:ln('M-1 3H6',2.200),nerv:ln('M-7 3.500q1.750-3 3.500 0t3.500 0 3.500 0 3.500 0',2.100),zz:`<ellipse cy="3" rx="2.600" ry="2.200" fill="${RED}" stroke="${K}" stroke-width="1.900"/>`,smug:ln('M-4 2.500Q1 4 6-.5',2.200)})[m]||ln('M-6 0Q-3 3.600 0-.4 3 3.600 6 0',2.100));
// ── 옷 ── c 몸판, s 소매, p 바지(없으면 배가 나온다), f 몸판 위 무늬. 몸 모양대로 잘린다
const flw=(x,y,s,c)=>at(x,y,s,[0,72,144,216,288].map(a=>el(n1(Math.sin(a/57.3)*4.500),n1(-Math.cos(a/57.3)*4.500),3.200,3.200,c)).join('')+el(0,0,2.300,2.300,'#ffd23f'));
const WEAR={
 office:{c:'#fff',s:'#fff',p:'#5a6b9c',f:R=>ln(R.d('M0-44V-14'),1.500,'#c9c1bb')+ln(R.d('M-17-42Q-14-32-10-26M-3-42Q-6-32-10-26'),2.400,'#39b36b')+R.g(-10,-20,uni(['M-6-6H6V6H-6Z'],'#fff',1.900)+el(0,-1.500,2.200,2.200,'#d3a172')+ln('M-3 3.500H3',1.400,'#9a8f88'))},
 hood:{c:'#ffd25e',s:'#ffd25e',f:R=>ln(R.d('M-6-34V-24M6-34V-25'),2,'#fff')+ln(R.d('M-16-14Q-13-24-8-24H8Q13-24 16-14'),2,'#c08f1f')},
 track:{c:'#4fa37a',s:'#4fa37a',p:'#4fa37a',f:R=>ln(R.d('M0-46V-14'),2,'#fff')+ln(R.d('M-31-26Q-35-14-32 2M31-26Q35-14 32 2'),3.200,'#fff')},
 knit:{c:'#fff6e4',s:'#fff6e4',f:R=>ln(R.d('M-40-36H40M-40-27H40M-40-18H40'),4,'#5b98ea')},
 pj:{c:'#b9cdf7',s:'#b9cdf7',p:'#b9cdf7',f:R=>[[-20,-34],[14,-30],[-8,-22],[22,-18],[-24,-14],[6,-10],[-13,-3],[20,-4]].map(([x,y])=>R.g(x,y,spark(0,0,.3,'#fff'))).join('')+ln(R.d('M0-46V-14'),1.600,'#7f96d6')},
 robe:{c:'#b0455a',s:'#b0455a',p:'#b0455a',f:R=>pt(R.d('M-16-48L0-20 16-48Z'),CR0)+ln(R.d('M-17-48L1-19M17-48L-1-19'),5,'#ffd98a')+ln(R.d('M-40-17Q0-11 40-17'),5,'#8d3346')},
 aloha:{c:'#4fc0b5',s:'#4fc0b5',f:R=>pt(R.d('M-9-48L0-34 9-48Z'),CR0)+ln(R.d('M0-34V-14'),1.500,'#2f8f86')+[[-19,-33,1],[17,-29,.9],[-10,-20,.85],[24,-17,.8],[-28,-18,.7]].map(([x,y,s],i)=>R.g(x,y,flw(0,0,s,i%2?'#fff':'#ff8fb0'))).join('')},
 apron:{c:'#fff',s:'#fff',f:R=>pt(R.d('M-18-46H18L24 6H-24Z'),'#ff9a86')+ln(R.d('M-18-46L-24 6M18-46L24 6'),1.800)+pt(R.d('M-10-20H10V-9Q0-6-10-9Z'),'#ffc7b8')+ln(R.d('M-10-20H10V-9Q0-6-10-9Z'),1.500)},
 pad:{c:'#7d92d8',s:'#7d92d8',f:R=>ln(R.d('M-40-37Q0-31 40-37M-40-27Q0-21 40-27M-40-18Q0-12 40-18'),1.900,'#5468b0')+ln(R.d('M0-46V-14'),2,'#fff')},
 suit:{c:'#46568a',s:'#46568a',p:'#46568a',f:R=>pt(R.d('M-13-50L0-20 13-50Z'),'#fff')+ln(R.d('M-13-48L0-20L13-48'),2.200)+R.g(0,-34,uni(['M-4-3H4L3 2 5.500 13 0 18-5.500 13-3 2Z'],'#ffcf3f',1.900))},
 shirt:{c:'#fff',s:'#fff',p:'#7a6a5c',f:R=>R.g(0,-32,uni(['M-4-3H4L3 2 5.500 14 0 19-5.500 14-3 2Z'],'#ff8fae',1.900))},
 work:{c:'#ff9a4f',f:R=>ln(R.d('M-40-22Q0-16 40-22'),5.500,'#fff3a8')+ln(R.d('M-13-48V-14M13-48V-14'),4.500,'#fff3a8')+ln(R.d('M0-46V-14'),1.700)},
 vest:{c:'#39936b',f:R=>pt(R.d('M-11-50L0-26 11-50Z'),'#fff')+ln(R.d('M-11-48L0-26L11-48M0-26V-14'),2)+el(...R(4.500,-20).map(n1),1.500,1.500,'#ffd23f')}};
const dress=(W,R,B,cy)=>clip(B,pt(R.d(`M-60 ${cy||-62}Q0 ${(cy||-62)-(cy?10:0)} 60 ${cy||-62}V${W.p?6:-13}Q0 ${W.p?8:-8} -60 ${W.p?6:-13}Z`),W.c)+(cy?ln(R.d(`M-60 ${cy}Q0 ${cy-10} 60 ${cy}`),2.200):'')+(W.p&&W.p!==W.c?pt(R.d('M-60-15Q0-10 60-15V8H-60Z'),W.p)+ln(R.d('M-60-15Q0-10 60-15'),2.200):'')+W.f(R)+(W.p?ln(R.d('M0-8V5'),2.200):ln(R.d('M-60-13Q0-8 60-13'),LW)));
// ── 모자 ── (0,0)은 목. 머리 꼭대기는 -66 언저리
const HAT={
 santa:f=>uni(['M-35-56C-30-92 6-104 34-92 52-84 58-66 55-52 45-64 38-66 34-56Z'],SR)+uni([[56,-49+f%2*2,8,8]],'#fff')+uni([{d:'M-37-54Q0-70 37-54',s:11}],'#fff'),
 night:f=>uni(['M-35-56C-32-94 4-104 36-90 58-80 66-60 62-44 50-60 40-66 34-56Z'],'#8f9be0')+clip('M-35-56C-32-94 4-104 36-90 58-80 66-60 62-44 50-60 40-66 34-56Z',spark(-12,-78,.42,'#fff')+spark(14,-86,.36,'#fff')+spark(42,-74,.4,'#fff'))+uni([[62,-41+f%2*2,7,7]],'#ffd86b')+uni([{d:'M-37-54Q0-70 37-54',s:9}],'#fff6e4'),
 beanie:()=>uni(['M-38-54C-38-86-20-96 0-96S38-86 38-54Z'],'#ee8a55')+ln('M-20-88Q-26-74-25-62M0-95V-64M20-88Q26-74 25-62',1.700,'#b9602f')+uni([{d:'M-38-53Q0-68 38-53',s:11.500}],'#ffb27d')+ln('M-24-64V-54M-8-68V-57M8-68V-57M24-64V-54',1.500,'#b9602f')+uni([[0,-99,8.500]],'#fff'),
 towel:()=>uni(['M-27-68Q-30-86-22-86H22Q30-86 27-68 0-77-27-68Z'],'#fff')+ln('M-26-75Q0-84 26-75',2.600,'#ff9a86')+ln('M-27-80Q0-88 27-80',1.500,'#ffc7b8'),
 sheep:()=>uni([[-46,-48,14.500],[46,-48,14.500],{d:'M-40-53Q0-73 40-53',s:13}],'#fff')+ln('M-46-48q4.500-4.500 7 0t-7 7-11-7 11-11M46-48q-4.500-4.500-7 0t7 7 11-7-11-11',2,'#9d938b')+ln('M-28-61Q0-72 28-61',1.800,'#ffb9a8'),
 straw:()=>uni([[0,-57,53,9]],'#f3cf7a')+uni(['M-27-57C-27-78-17-81 0-81S27-78 27-57Q0-51-27-57Z'],'#f7dc97')+ln('M-27-62Q0-56 27-62',5.500,SR),
 glass:(f,o)=>at(o.lx||0,o.ly||0,1,'<g fill="none" stroke="#2b211e" stroke-width="2.200"><circle cx="-13.500" cy="-29" r="10.500"/><circle cx="13.500" cy="-29" r="10.500"/></g>'+ln('M-3-30Q0-32 3-30',2.200))};
// ── 몸틀 ── 머리와 몸 두 덩어리. sp: {f 털색, b 배색, H 머리 모양, hb 머리에 붙는 귀·머리카락, hi 머리 안쪽 무늬, face, neck 목에 두르는 것, tail}
const BD='M0-52C14-52 21-47 25-36 29-26 33-19 33-10 33 1 22 4 0 4S-33 1-33-10C-33-19-29-26-25-36-21-47-14-52 0-52Z';
function fig(sp,o={}){const F=sp.f,R=rig(o,48),B=R.d(sp.bd||BD),W=typeof o.w==='object'?o.w:WEAR[o.w===undefined?sp.w:o.w],p=R(0,-48),a=R.a(-48)*.55+(o.hr||0),sl=W&&W.s,aw=sp.aw||12.500,q=o.hs||1,H=sp.H;
 const A=l=>(l||[]).map(d=>({d:R.d(d),s:aw,sl,f:sp.af})),legs=o.legs?o.legs.map(d=>({d:R.d(d),s:14.500})):o.feet===0?[]:[[-14,1,12,6.500],[14,1,12,6.500]],tl=o.tail===0||!sp.tail?[]:[{d:R.d(sp.tail[o.tail||'rest']||o.tail)}];
 const hat=o.hat&&HAT[o.hat],no=hat&&o.hat!=='glass';
 return(tl.length&&sp.tm?uni(tl,F)+sp.tm(R,o):'')+uni([...(sp.tm?[]:tl),...legs,...A(o.back),{d:B}],F)+(W?dress(W,R,B,sp.cy):clip(B,R.g(0,-13,el(0,0,21,25,sp.b))))+(o.legs||o.feet===0||W&&W.p?'':ln(R.d('M0-3V4'),2))+(o.mid||'')+(o.front||[]).map(d=>(sp.neck?limb:limb0)(R.d(d),aw,sp.af||F,sl)).join('')+(sp.neck&&o.sc!==0?sp.neck(R,o):'')+
 `<g transform="translate(${n1(p[0]+(o.hx||0))} ${n1(p[1]+(o.hy||0))}) rotate(${n1(a)})${q!==1?` scale(${n1(100/Math.sqrt(q))/100} ${q})`:''}">`+uni([...sp.hb(o,no),{d:H}],F)+sp.hi(o,no)+sp.face(o.m||'ok',o)+(hat?hat(o.fr||0,o):'')+(o.hp||'')+`</g>`+(o.obj||'')+(o.over||[]).map(d=>limb0(R.d(d),aw,sp.af||F,sl)).join('')+(o.post||'')}
// ── 달수 ── 목도리 한쪽은 빨강(오름), 한쪽은 파랑(내림). 잔머리가 기분을 따라 움직인다
const FR='#d3a172',CR0='#fff5e4',EA='#b07c50',SR='#f0604f',SB='#5b98ea';
const TUF={rest:'M-6 5C-8-6-1-13 10-13 5-9 6-3 6 5Z',lean:'M-6 5C-10-4-5-13 6-15 3-10 6-3 6 5Z',up:'M-6 5C-9-6-6-16 0-22 5-16 8-6 6 5Z',up2:'M-6 5C-6-7 0-16 7-20 7-13 9-4 6 5Z',zig:'M-7 5L-11-8-4-6-6-19 6-5 1-6 7 5Z',zig2:'M-7 5L-6-9 0-6 2-20 9-6 4-7 7 5Z'};
const TAIL={rest:'M20-10C36-6 47-13 51-27 54-38 66-35 64-23 60-3 42 6 20 4Z',wag:'M20-10C36-7 45-18 45-32 46-43 58-43 58-32 57-8 42 5 20 4Z',up:'M18-12C33-12 39-25 38-41 38-51 50-51 51-41 53-18 42 2 20 3Z',low:'M20-9C36-8 48-4 60-5 70-6 71 5 61 6 46 8 32 7 20 3Z',back:'M-20-10C-36-6-47-13-51-27-54-38-66-35-64-23-60-3-42 6-20 4Z',back2:'M-20-10C-36-7-45-18-45-32-46-43-58-43-58-32-57-8-42 5-20 4Z',fly:'M-14-24C-30-28-44-34-56-41-66-46-72-35-63-29-48-19-34-12-16-8Z',fly2:'M-14-23C-30-25-44-26-58-29-69-31-70-18-60-17-46-13-32-9-16-8Z'};
function scarf(R,o={}){const w=o.wind||0,u=o.lift||0,kx=o.kx===undefined?16:o.kx,a=n1(w*.5),b=n1(18-u),d=(k,q)=>`M0 0Q${n1(a*.4+k)} ${n1(b*.5)} ${n1(a+q)} ${b}`;return uni([{d:R.d('M-25-43Q0-30 25-43'),s:12.500}],SR)+uni([{d:d(4,3),s:9,t:R.t(kx,-35)}],SB)+uni([{d:d(-1,-5),s:9,t:R.t(kx,-35)}],SR)+uni([{e:[0,0,6.500,6],t:R.t(kx,-37)}],SR)}
const wsk=(x=36,y=-21)=>ln(`M${-x} ${y}l-9-1.500M${-x} ${y+5}l-9 2M${x} ${y}l9-1.500M${x} ${y+5}l9 2`,1.500),blu=(x,y,c=PINK)=>el(-x,y,5,3.300,c,0,0,.75)+el(x,y,5,3.300,c,0,0,.75);
const DAL={f:FR,b:CR0,H:'M0-66C24-66 39-59 45-44C49-33 55-25 55-10C55 5 35 9 0 9S-55 5-55-10C-55-25-49-33-45-44C-39-59-24-66 0-66Z',tail:TAIL,neck:scarf,
 hb:(o,no)=>[[-46,-45,8.500],[46,-45,8.500],...(no||o.tuft===0||o.tuft==='droop'?[]:[{d:TUF[o.tuft||'rest'],t:'translate(0 -64)'}])],
 hi:(o,no)=>el(-47,-45.500,3.500,3.500,EA)+el(47,-45.500,3.500,3.500,EA)+clip(DAL.H,`<g transform="translate(${n1((o.lx||0)*.8)} ${n1((o.ly||0)*.8)})">${pt('M-70-8C-50-30-22-31 0-22C22-31 50-30 70-8V24H-70Z',CR0)}</g>`)+(o.tuft==='droop'&&!no?sh('M-7-62C-6-73 10-74 15-65 18-58 15-52 10-48 11-56 5-60-3-59Z',FR)+pt('M-7.500-59C-7-68 0-71 4-70L4-58Z',FR):''),
 face:(m,o)=>{const x=o.lx||0,y=o.ly||0;return`<g transform="translate(${x} ${-29+y})">${eyes(m,o)}</g><g transform="translate(${n1(x*1.250)} ${n1(-21+y*1.100)})">`+pt('M-5-2.600Q0-4.600 5-2.600 4.600 1.700 0 3.400-4.600 1.700-5-2.600Z',K)+ln('M0 3V4.600',1.800)+at(0,m==='wow'?4:5,.92,mouth(m==='down'?'ok':m))+'</g>'+wsk(36,-21+y*.6)+`<g transform="translate(${x} ${y})">${blu(28,-18)}</g>`}};
const spark=(x,y,s,c='#ffd86b')=>at(x,y,s,pt('M0-12Q2-2 12 0 2 2 0 12-2 2-12 0-2-2 0-12',c));
const RND='M0-64C28-64 49-51 52-30 57-14 53 0 42 5 30 10 14 9 0 9S-30 10-42 5C-53 0-57-14-52-30-49-51-28-64 0-64Z';
const nz=(a=4.600,b=3.400)=>el(0,0,a,b,K),mir=d=>d.replace(/(-?\d*\.?\d+)[ ,]?(-?\d*\.?\d+)/g,(_,x,y)=>`${-x} ${y} `);
const paint0=()=>{const e=document.createElement('div');e.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${GD.join('')}</defs></svg>`;document.body.prepend(e.firstChild)};

/* ── 식구들 ── 털색과 귀, 무늬, 얼굴만 다르고 몸틀은 달수와 같다 */
const FM={rest:'M20-10C36-6 47-13 51-27 54-38 66-35 64-23 60-3 42 6 20 4Z',wag:'M20-10C36-7 45-18 45-32 46-43 58-43 58-32 57-8 42 5 20 4Z'},BT={rest:'M22-14C46-6 40-30 44-48 48-64 72-62 74-42 76-14 54 8 22 5Z',wag:'M22-14C44-8 36-32 42-50 50-66 74-60 72-38 72-12 52 8 22 5Z'};
const gf=(g=16,y=-26,ny=-16,n=nz(4,3),wh=0,bx=34)=>(m,o)=>`<g transform="translate(0 ${y})">${eyes(m,{g})}</g>${blu(bx,ny+3)}${at(0,ny,1,n+at(0,4.8,.95,mouth(m==='down'?'ok':m)))}${wh?wsk(37,ny+1):''}`;
const mz=(c,w=24,h=16,y=-6)=>clip(RND,el(0,y,w,h,c)),ear2=(x,y,r,c)=>el(-x,y,r,r,c)+el(x,y,r,r,c),S2=(a,b=[])=>()=>[...a,...b];
const CATE='M-49-34C-54-56-52-78-45-78-35-77-22-67-14-58Z',CATI='M-43-46C-46-60-45-69-42-69-36-68-29-62-25-58Z',cat=(f,b,hi='')=>({f,b,H:RND,tail:FM,hb:S2([{d:CATE},{d:mir(CATE)}]),hi:()=>pt(CATI,'#ffc0b8')+pt(mir(CATI),'#ffc0b8')+clip(RND,hi)+mz(b,20,14,-8),face:gf(17,-26,-16,nz(3.6,2.8),1)});
const SPC={
 otter:{...DAL,neck:0},
 rabbit:{f:'#fffaf3',b:'#fff',H:RND,hb:S2([[-17,-78,9.5,21,-7],[18,-77,9.5,21,9]]),hi:()=>el(-17,-78,4,13,'#ffc4c4',0,-7)+el(18,-77,4,13,'#ffc4c4',0,9),face:gf(16,-26,-16,nz(3.4,2.6))},
 bear:{f:'#a9774f',b:'#f4dcb8',H:RND,hb:S2([[-40,-55,13],[40,-55,13]]),hi:()=>ear2(40,-55,6,'#e7b98f')+mz('#f4dcb8',20,14,-9),face:gf(18,-28,-17,nz(5,3.6))},
 squirrel:{f:'#d98a4c',b:'#fff1dc',H:RND,tail:BT,hb:S2([{d:'M-42-44C-50-66-44-82-39-80-30-76-22-66-17-60Z'},{d:mir('M-42-44C-50-66-44-82-39-80-30-76-22-66-17-60Z')}]),hi:()=>clip(RND,el(-26,-6,24,19,'#fff1dc')+el(26,-6,24,19,'#fff1dc')+pt('M-7-66H7L4-42H-4Z','#b3662e')),face:gf(16,-27,-16,nz(3.6,2.8))},
 calico:cat('#fff8ec','#fff',pt('M-60-70H-6Q-10-44-30-36T-60-24Z','#f0a55a')+pt('M60-70H14Q16-50 34-42T60-34Z','#5b5058')),
 graycat:cat('#d5d3de','#fff',pt('M-7-66H7L4-48H-4ZM-22-64H-13L-13-52H-18ZM22-64H13L13-52H18Z','#aeabbd')),
 tiger:cat('#f5a94e','#fff6e4',pt('M-6-66H6L3-46H-3ZM-24-64H-14L-13-50H-18ZM24-64H14L13-50H18ZM-56-30L-38-26-56-20ZM56-30L38-26 56-20ZM-56-14L-40-12-54-6ZM56-14L40-12 54-6Z','#7a4a2e')),
 blackcat:cat('#4c4856','#8b8697'),
 fox:{f:'#ee8b4a',b:'#fff6ea',H:RND,tail:BT,hb:S2([{d:CATE},{d:mir(CATE)}]),hi:()=>pt(CATI,'#5b4540')+pt(mir(CATI),'#5b4540')+clip(RND,pt('M-60-16C-40-34-16-26 0-10 16-26 40-34 60-16V20H-60Z','#fff6ea')),face:gf(17,-27,-14,nz(4,3))},
 snowfox:{f:'#eef4fb',b:'#fff',H:RND,tail:BT,hb:S2([{d:CATE},{d:mir(CATE)}]),hi:()=>pt(CATI,'#bcd3ee')+pt(mir(CATI),'#bcd3ee'),face:gf(17,-27,-14,nz(4,3))},
 dog:{f:'#f0d3a4',b:'#fff6e4',H:RND,tail:FM,hb:S2([]),hi:()=>uni([[-47,-32,11,23,12]],'#b98352')+uni([[47,-32,11,23,-12]],'#b98352')+mz('#fff6e4',22,15,-8),face:gf(16,-28,-17,nz(5,3.7))},
 pig:{f:'#ffc4c4',b:'#ffe3df',H:RND,hb:S2([{d:'M-46-44C-54-62-50-74-42-72-32-70-22-64-18-57Z'},{d:mir('M-46-44C-54-62-50-74-42-72-32-70-22-64-18-57Z')}]),hi:()=>pt('M-42-50C-46-60-45-66-41-66-35-65-29-61-26-58Z','#ff9fa5')+pt(mir('M-42-50C-46-60-45-66-41-66-35-65-29-61-26-58Z'),'#ff9fa5'),face:(m)=>`<g transform="translate(0 -27)">${eyes(m,{g:18})}</g>${blu(35,-12,'#ff8f98')}${at(0,-15,1,uni([[0,0,12,8.5]],'#ff9fa5',2.300)+el(-4,0,2,2.8,K)+el(4,0,2,2.8,K)+at(0,11,.8,mouth(m==='down'?'ok':m)))}`},
 turtle:{f:'#a9d58c',b:'#fff3cf',H:RND,tm:(R)=>sh(R.d('M-38-46C-20-60 20-60 38-46 52-30 50-4 38 0H-38C-50-4-52-30-38-46Z'),'#b98a5a'),tail:{rest:'M-38-46C-20-60 20-60 38-46 52-30 50-4 38 0H-38C-50-4-52-30-38-46Z',wag:'M-38-46C-20-60 20-60 38-46 52-30 50-4 38 0H-38C-50-4-52-30-38-46Z'},hb:S2([]),hi:()=>clip(RND,el(-26,-54,8,5,'#8bbd6d')+el(20,-57,9,5,'#8bbd6d')),face:gf(19,-27,-16,el(-2.5,0,1.2,1.2,K)+el(2.5,0,1.2,1.2,K))},
 chick:{f:'#ffdf72',b:'#fff3c4',af:'#ffcf47',H:RND,hb:S2([{e:[0,0,4.5,9,-20],t:'translate(-5 -67)'},{e:[0,0,4.5,10,18],t:'translate(5 -68)'}]),hi:()=>'',face:(m)=>`<g transform="translate(0 -26)">${eyes(m,{g:18})}</g>${blu(34,-13,'#ff9d6e')}${at(0,-15,1,uni(['M-8-1C-5-7 5-7 8-1 5 5 2 7 0 7S-5 5-8-1Z'],'#ff9b3d',2.200)+ln('M-7 0Q0 2.500 7 0',1.700))}`},
 hamster:{f:'#f3c08a',b:'#fff6ea',H:RND,hb:S2([[-37,-56,10.5],[37,-56,10.5]]),hi:()=>ear2(37,-56,5,'#ffb3a8')+clip(RND,pt('M-9-66H9L16-34C40-34 58-20 58 0V20H-58V0C-58-20-40-34-16-34Z','#fff6ea')),face:gf(16,-26,-16,nz(3.4,2.6))},
 penguin:{f:'#5b6b8c',b:'#fff',H:RND,hb:S2([]),hi:()=>clip(RND,el(-19,-20,25,25,'#fff')+el(19,-20,25,25,'#fff')+el(0,-4,30,16,'#fff')),face:(m)=>`<g transform="translate(0 -26)">${eyes(m,{g:16})}</g>${blu(31,-13)}${at(0,-16,1,uni(['M-8-1C-5-6 5-6 8-1 5 4 2 6 0 6S-5 4-8-1Z'],'#ffb13d',2.200)+ln('M-7 0Q0 2.300 7 0',1.700))}`},
 koala:{f:'#b9bccb',b:'#f3f3f8',H:RND,hb:S2([[-49,-46,18],[49,-46,18]]),hi:()=>uni([[-49,-45,10]],'#ffe0e0',.01)+uni([[49,-45,10]],'#ffe0e0',.01),face:gf(18,-27,-19,el(0,2,7,10,K))},
 panda:{f:'#fff',b:'#fff',af:'#4b4750',H:RND,hb:S2([{e:[-39,-55,14],f:'#4b4750'},{e:[39,-55,14],f:'#4b4750'}]),hi:()=>clip(RND,el(-18,-26,14,16,'#4b4750',0,28)+el(18,-26,14,16,'#4b4750',0,-28)),face:(m)=>`<g transform="translate(0 -27)">${m==='joy'?ln('M-23 2Q-17-6-11 2M23 2Q17-6 11 2',2.800,'#fff'):m==='down'||m==='zz'?ln('M-22 0Q-17 5-12 0M22 0Q17 5 12 0',2.800,'#fff'):[-16,16].map(x=>el(x,0,4.600,m==='wow'?7:5.600,'#fff')+el(x,.8,3,3.900,K)).join('')}</g>${blu(38,-10)}${at(0,-15,1,nz(4.4,3.2)+at(0,4.8,.95,mouth(m==='down'?'ok':m)))}`},
 frog:{f:'#9fd67f',b:'#f2f9d8',H:'M0-58C28-58 52-46 55-27 58-10 52 3 40 7 28 10 14 9 0 9S-28 10-40 7C-52 3-58-10-55-27-52-46-28-58 0-58Z',hb:S2([[-26,-57,14],[26,-57,14]]),hi:()=>clip('M0-58C28-58 52-46 55-27 58-10 52 3 40 7 28 10 14 9 0 9S-28 10-40 7C-52 3-58-10-55-27-52-46-28-58 0-58Z',el(0,6,46,17,'#e6f5c4')),face:(m)=>`<g transform="translate(0 -56)">${eyes(m,{g:26})}</g>${blu(38,-20,'#ff9d8c')}${at(0,-21,m==='joy'||m==='wow'?1.500:1,m==='joy'||m==='wow'||m==='star'?mouth(m):m==='sad'||m==='nerv'?ln('M-13 4Q0-4 13 4',2.300):ln('M-17 0Q0 9 17 0',2.300))}`},
 mouse:{f:'#cbc7d2',b:'#f6f3f8',H:RND,tail:FM,hb:S2([[-42,-56,17],[42,-56,17]]),hi:()=>uni([[-42,-56,9.5]],'#ffc9cc',.01)+uni([[42,-56,9.5]],'#ffc9cc',.01),face:gf(16,-26,-15,el(0,0,4,3.2,'#ff8f98',1.700),1)},
 bluebird:{f:'#8cc8f2',b:'#fff6e4',af:'#5ba9e0',H:RND,tail:{rest:'M14-8C30-4 46 4 56 13 44 18 22 13 6 3Z',wag:'M14-10C32-10 48-6 60 2 48 10 24 10 6 3Z'},hb:S2([{e:[0,0,4.5,10,-22],t:'translate(-7 -67)'},{e:[0,0,5,12,4],t:'translate(3 -69)'}]),hi:()=>mz('#fff6e4',34,22,0),face:(m)=>`<g transform="translate(0 -28)">${eyes(m,{g:18})}</g>${blu(33,-14)}${at(0,-16,1,uni(['M-7-1C-5-6 5-6 7-1 5 4 2 7 0 7S-5 4-7-1Z'],'#ffb13d',2.200)+(m==='joy'||m==='wow'||m==='star'?el(0,2,3,2.600,RED,1.500):ln('M-6 0Q0 2.300 6 0',1.700)))}`},
 monkey:{f:'#b67a50',b:'#ffe2c2',H:RND,tail:FM,hb:S2([[-53,-26,12],[53,-26,12]]),hi:()=>uni([[-53,-26,6]],'#ffc9a5',.01)+uni([[53,-26,6]],'#ffc9a5',.01)+clip(RND,el(-15,-30,20,20,'#ffe2c2')+el(15,-30,20,20,'#ffe2c2')+el(0,-8,37,19,'#ffe2c2')),face:gf(15,-28,-15,el(-2,0,1.2,1.2,K)+el(2,0,1.2,1.2,K))},
 goat:{f:'#fbf6ec',b:'#fff',H:RND,hb:S2([[-56,-34,14,7,24],[56,-34,14,7,-24]]),hi:()=>uni(['M-26-58C-32-76-26-92-18-92-14-84-14-70-12-61Z'],'#cdb38f',2.300)+uni(['M26-58C32-76 26-92 18-92 14-84 14-70 12-61Z'],'#cdb38f',2.300),face:(m,o)=>gf(18,-27,-17,nz(4.2,3))(m,o)+at(0,0,1,uni(['M-10 1Q-9 18 0 24 9 18 10 1 0 6-10 1Z'],'#d9c6a8',2.200))},
 lion:{f:'#ffcf7d',b:'#fff1d3',H:RND,tail:FM,hb:S2(Array.from({length:13},(_,i)=>{const a=Math.PI*(1.32-i*1.64/12);return{e:[n1(Math.cos(a)*56),n1(-26-Math.sin(a)*43),14.5],f:'#e07f4f'}})),hi:()=>mz('#fff1d3',21,14,-8),face:gf(17,-28,-17,nz(4.6,3.4),1)},
 owl:{f:'#a58a78',b:'#f7e8cf',af:'#8a6f60',H:RND,hb:S2([{d:'M-46-40C-54-62-50-80-45-78-34-74-22-66-16-60Z'},{d:mir('M-46-40C-54-62-50-80-45-78-34-74-22-66-16-60Z')}]),hi:()=>clip(RND,el(-19,-25,23,22,'#f7e8cf')+el(19,-25,23,22,'#f7e8cf')),face:(m)=>`<g transform="translate(0 -26)">${eyes(m,{g:18})}</g>${blu(36,-9)}${at(0,-16,1,uni(['M-5-3H5L0 7Z'],'#ffb13d',2.200))}`}};
/* 옷 짓기 */
const CL=(c,o={})=>({c,s:o.s||c,p:o.p,f:R=>(o.st?[-41,-32,-23].map(y=>ln(R.d(`M-40 ${y}H40`),4,o.st)).join(''):'')+(o.ck?ln(R.d('M-14-50V-12M10-50V-12M-40-36H40M-40-22H40'),2.600,o.ck):'')+(o.dt?[[-18,-36],[6,-40],[17,-27],[-6,-26],[-22,-20],[10,-17]].map(([x,y])=>R.g(x,y,el(0,0,2.500,2.500,o.dt))).join(''):'')+(o.v?pt(R.d('M-10-50L0-25 10-50Z'),o.v)+ln(R.d('M-10-50L0-25 10-50'),2):'')+(o.bt?ln(R.d('M0-25V-12'),1.800)+[-21,-15].map(y=>R.g(5,y,el(0,0,1.700,1.700,o.bt))).join(''):'')+(o.tie?R.g(0,-31,uni(['M-4-3H4L3 2 5.500 13 0 18-5.500 13-3 2Z'],o.tie,1.900)):'')+(o.cr?R.g(10,-24,uni(['M-5.500-5.500H5.500V5.500H-5.500Z'],'#fff',1.700)+ln('M0-3V3M-3 0H3',1.900,'#ef6b5e')):'')+(o.ap?pt(R.d('M-17-47H17L25 7H-25Z'),o.ap)+ln(R.d('M-17-47L-25 7M17-47L25 7'),2)+pt(R.d('M-11-23H11V-12Q0-8-11-12Z'),'#ffffff66')+ln(R.d('M-11-23H11V-12Q0-8-11-12Z'),1.700):'')+(o.tp?ln(R.d('M-13-46Q-10-30-11-10M13-46Q10-30 11-18'),6.500)+ln(R.d('M-13-46Q-10-30-11-10M13-46Q10-30 11-18'),3.500,'#ffd45c'):'')+(o.bg?ln(R.d('M-16-47Q-20-28-18-10M16-47Q20-28 18-10'),6.500)+ln(R.d('M-16-47Q-20-28-18-10M16-47Q20-28 18-10'),3.400,o.bg):'')});
/* 머리에 얹는 것 */
const ON={
 glass:g=>`<g fill="#ffffff30" stroke="${K}" stroke-width="2.200"><circle cx="${-(g||16)}" cy="-27" r="10.500"/><circle cx="${g||16}" cy="-27" r="10.500"/></g>${ln(`M${10.5-(g||16)}-28Q0-30 ${(g||16)-10.5}-28`,2.200)}`,
 cap:c=>uni(['M-41-47C-42-80-22-88 0-88S42-80 41-47Z'],c)+ln('M-14-86Q-19-72-19-56M14-86Q19-72 19-56',1.700,'#0003')+uni([{d:'M-46-47Q0-62 46-47',s:9}],c),
 phones:()=>ln('M-54-26C-58-70-30-84 0-84S58-70 54-26',10)+ln('M-54-26C-58-70-30-84 0-84S58-70 54-26',4.800,'#fff3dc')+uni([[-54,-24,8,12]],'#f0776c')+uni([[54,-24,8,12]],'#f0776c'),
 pencil:()=>`<g transform="rotate(-22 40 -52)">${uni(['M24-56H60V-48H24L16-52Z'],'#f3b93f',2)}${ln('M54-56v8',1.800)}</g>`,
 shade:()=>sh('M-30-36H-4Q-4-18-17-18T-30-36ZM4-36H30Q30-18 17-18T4-36Z','#26242e',2.200)+ln('M-4-34H4M-30-34L-50-37M30-34L50-37',2.400)+ln('M-24-31l5 7M10-31l5 7',2.200,'#9fb0e0'),
 flower:()=>flw(38,-56,1.700,'#ff9fc0'),nurse:()=>uni(['M-20-64Q0-76 20-64L17-50Q0-57-17-50Z'],'#fff',2.300)+ln('M0-66v9M-4.500-61.500h9',2.400,'#ef6b5e'),
 stache:()=>uni(['M0-9Q-8-17-17-9-10-3 0-7 10-3 17-9 8-17 0-9Z'],'#fff6e4',1.900),plaster:()=>`<g transform="rotate(-22 33 -8)">${uni(['M23-12H43V-4H23Z'],'#ffe0b8',1.900)}</g>`,bows:()=>uni(['M0-62L-17-71Q-20-62-17-53ZM0-62L17-71Q20-62 17-53Z',[0,-62,5]],'#ff8f98',2.200),
 beret:()=>uni(['M-47-46Q-50-82 4-86 54-82 49-50 30-42 0-52-30-40-47-46Z'],'#6f8fd0',2.500)+ln('M4-86l3-9',4.500),beanie:()=>HAT.beanie(),straw:()=>HAT.straw(),pin:()=>at(38,-54,1,uni([[-5,-3,7,4.500,30],[5,-3,7,4.500,-30]],'#86cf6c',2)+ln('M0 0v6',2))};
const NK={dal:(R,o)=>scarf(R,{...o,kx:16}),scarf:R=>uni([{d:R.d('M-25-43Q0-30 25-43'),s:12.500}],'#f0604f')+uni([{d:'M0 0Q-1 9-4 17',s:9,t:R.t(15,-35)}],'#f0604f'),bow:R=>R.g(0,-39,uni(['M0 0L-13-7.500Q-16 0-13 7.500ZM0 0L13-7.500Q16 0 13 7.500Z',[0,0,4.500]],'#ff8f98',2.300))};
const MOOD={calm:'ok',smile:'ok',laugh:'joy',read:'ok',tired:'blank',sad:'sad',shock:'wow',sweat:'nerv',gloom:'sad',spark:'star',focus:'down',love:'joy'};

/* z: {sp 동물, w 옷, on 머리에 얹는 것들, nk 목, g 눈 사이} */
function draw1(z,m,x,f,fx){const S=SPC[z.sp],e=MOOD[m]||'ok',ar=x.arm,on=(z.on||[]).map(q=>typeof q==='string'?ON[q](z.g):ON[q[0]](q[1])).join('')+(fx||''),hat=(z.on||[]).some(q=>['cap','beret','beanie','straw'].includes(q[0])||['beret','beanie','straw'].includes(q)),nk=z.nk&&NK[z.nk],lo=m==='sad'||m==='gloom'||m==='tired';
 const o={w:z.w,m:e,bend:f?-2.500:2.500,hr:f?-3:3,sq:f?1.020:.990,tuft:hat?'droop':lo?'droop':f?'rest':'lean',tail:S.tail?(f?'rest':'wag'):0,hp:on,front:['M-21-38Q-37-28-34-14','M21-38Q37-28 34-14']};
 if(hat&&z.sp==='otter')o.tuft=0;
 if(m==='laugh'&&!ar){o.front=[];o.back=f?['M-21-38Q-44-38-56-54','M21-38Q46-34 60-46']:['M-21-38Q-46-34-60-46','M21-38Q44-38 56-54']}
 if(m==='read')o.ly=4;
 if(m==='shock'&&!ar){o.front=[];o.back=f?['M-21-38Q-46-30-60-44','M21-38Q46-30 60-44']:['M-21-38Q-46-32-58-49','M21-38Q46-32 58-49']}
 if(m==='spark'&&!ar)o.front=['M-21-38Q-42-20-12-15','M21-38Q42-20 12-15'];
 if(ar?.k==='book'){o.ly=2;o.front=['M-21-38Q-46-22-25-13','M21-38Q46-22 25-13'];o.mid=at(0,-15,1,uni(['M-25-12Q-12-18 0-11 12-18 25-12V10Q12 4 0 11-12 4-25 10Z'],ar.c,2.400)+ln('M0-10V10',2)+ln('M-19-6Q-11-9-5-5M19-6Q11-9 5-5',1.900,'#fff8e6'))}
 if(ar?.k==='cup'){o.front=['M-21-38Q-44-20-14-14','M21-38Q44-20 14-14'];o.mid=at(0,-18,1,uni(['M-11-9H11V3Q11 12 0 12T-11 3Z'],'#fff',2.300)+el(0,-9,11,3,'#8a5b3d',2)+`<g class="steam">${ln('M-4-16q-4-4 0-8M4-16q-4-4 0-8',2,'#fff')}</g>`)}
 if(ar?.k==='broom'){o.front=['M-21-38Q-37-28-34-14','M21-38Q38-20 55-28'];o.mid=ln('M56-62V-8',8)+ln('M56-62V-8',3.600,'#c98f58')+uni(['M47-14H65L71 6H41Z'],'#eac06a',2.400)+ln('M52-8l-3 11M56-8V3M60-8l3 11',1.700)}
 return fig(nk?{...S,neck:nk}:S,o)}
 return {GD,ink,draw1,CL,SPC,paint0}})();

ZOO.paint0();
{const c=ZOO.CL,
 L=(o,z)=>{o.z=z};
 L(ME,{sp:'otter'});
 L(BOSS.look,{sp:'owl',w:c('#8f8bb8',{v:'#fff6e4',p:'#6d6890'}),on:['glass'],g:18});
 L(WHO.jh.look,{sp:'rabbit',w:c('#a9dbe4',{p:'#fff',cr:1,v:'#fff'})});
 L(WHO.dk.look,{sp:'bear',w:c('#e2b45f',{v:'#fff',p:'#7c6a58'}),on:[['cap','#7f9a6a'],'stache']});
 L(WHO.ia.look,{sp:'squirrel',w:c('#f3e6cf',{ck:'#e08a6a',p:'#7c93bd'}),on:['glass','pencil']});
 L(WHO.sk.look,{sp:'calico',w:c('#c9a7d8',{tp:1,p:'#8d7aa8'})});
 L(WHO.do.look,{sp:'fox',w:c('#7fb8b0',{v:'#fff',p:'#5f7086'}),on:['phones']});
 const T=[{sp:'panda',w:c('#fff6e4',{st:'#6f9fdc',p:'#7c93bd'})},{sp:'frog',w:c('#ffe9a8',{dt:'#f0a55a',p:'#c98f58'})},{sp:'mouse',w:c('#e8a9c0',{v:'#fff',bt:'#fff',p:'#8d7aa8'}),on:['glass']},{sp:'bluebird',w:c('#ffb9b0',{v:'#fff',p:'#7c93bd'}),on:['phones']},{sp:'tiger',w:c('#5fae8e',{st:'#fff',p:'#fff'})},{sp:'snowfox',w:c('#a9c9f0',{cr:1,v:'#fff',p:'#fff'}),on:['nurse']},{sp:'monkey',w:c('#ffd45c',{st:'#fff',p:'#5fae9e'}),on:['bows','plaster']},{sp:'goat',w:c('#6f86b0',{v:'#fff',p:'#7c6a58'}),on:['beret']},{sp:'lion',w:c('#a56a9a',{dt:'#ffd45c',p:'#4c4856'}),on:['flower']},{sp:'blackcat',w:c('#5d6478',{v:'#fff',tie:'#e8574a',p:'#5d6478'}),on:['shade']}];
 addEventListener('zoo-ten',()=>{TEN.forEach((t,i)=>L(t.look,T[i]));L(TEN[6].look2,{sp:'monkey',w:c('#5fae9e',{st:'#fff',p:'#e08a6a'})})})}
const ZHOME=ZOO.CL('#b9cdf7',{dt:'#fff',p:'#b9cdf7'}),ZMINI={sp:'otter',w:ZOO.CL('#ffd45c',{st:'#fff',p:'#7fb0d8',bg:'#f0776c'})};
/* 달수는 앞치마와 걸친 것에 따라 옷이 바뀐다 */
function zOf(o){if(o.z&&o.z.w)return o.z;if(!o.z)return ZMINI;return{sp:'otter',w:o.apron?ZOO.CL('#fffaf0',{ap:o.apron}):ZHOME,on:[...(o.glass?['glass']:[]),...(o.hat?[o.hat]:[])],g:13,nk:o.neck||'dal'}}
let ZI=0;
function person(o,m='calm',x={}){const z=zOf(o),fx=FX_[{sweat:'sweat',tired:'huff',shock:'shock',gloom:'gloom',spark:'spark',laugh:'laugh',love:'love'}[m]]?.()||'',one=f=>{const g=ZOO.draw1(z,m,x,f,fx);return `<g transform="translate(0 51) scale(1.060)">${x.hal||x.one?g:ZOO.ink(g,f+(ZI++%2)*2)}</g>`};return x.one?one(0):`<g><g class="f1">${one(0)}</g><g class="f2">${one(1)}</g></g>`}
Object.assign(ARM,{book:c=>({k:'book',c}),cup:()=>({k:'cup'}),broom:()=>({k:'broom'})});
