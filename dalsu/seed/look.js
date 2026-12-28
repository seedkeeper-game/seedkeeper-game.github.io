// 살펴보기. 차트 말고 시장·돈·재료·회사까지 한 장에서 본다. 공부방 '종합'의 일곱 칸과 순서가 같다
// 회사 숫자는 이름에서 만들어 낸 가짜다. 순한맛은 튼튼하고, 매운맛 둘은 감점과 탈락이다
const finOf=(sp,i)=>{const R=rng(h32(...[...sp.name].map(c=>c.charCodeAt(0)),7)),u=(a,b)=>a+(b-a)*R(),n=v=>Math.round(v/10)*10,k=sp.k,w=k===2?i%6===5?3:2:k,b=u(300,2400),
 op=w===0?[b*.82,b*.93,b*u(1,1.18)]:w===1?[b*.8,b*u(.45,.7),b*u(.75,.98)]:w===2?[-b*.12,-b*.16,-b*.13]:[-b*.1,-b*.19,-b*.31],debt=Math.round(w===0?u(38,95):w===1?u(95,165):w===2?u(130,185):u(225,330)),bank=/은행$/.test(sp.name);
 return{op:op.map(n),debt,bank,note:w===3?'1년 새 유상증자 공시가 2번 있었어요.':w===2?'1년 새 전환사채 공시가 1번 있었어요.':'눈에 띄는 나쁜 공시가 없어요.',c:w===0?'g':w===1?'q':w===2?'q':'b',m:w===0?'3년 내리 벌었어요':w===1?'벌지만 들쭉날쭉해요':w===2?'3년 내리 적자라 감점이에요':'적자에 빚이 많아 탈락이에요'}};
const Look=(()=>{const eok=v=>`${v<0?'-':''}${Math.abs(v).toLocaleString()}억`;
const barS=a=>{const m=Math.max(...a.map(Math.abs)),neg=a.some(v=>v<0),pos=a.some(v=>v>0),z=neg&&!pos?14:58;return`<svg viewBox="0 0 220 78" class="lkb" role="img" aria-label="최근 3년 영업이익 ${a.map(eok).join(', ')}">${a.map((v,i)=>{const h=Math.max(3,Math.abs(v)/m*40),x=16+i*72,y=v<0?z:z-h;return`<rect x="${x}" y="${y.toFixed(1)}" width="44" height="${h.toFixed(1)}" rx="5" fill="var(--${v<0?'dn':'up'})"/><text x="${x+22}" y="${v<0?(y+h+12).toFixed(1):(y-4).toFixed(1)}" text-anchor="middle" font-size="11" fill="var(--ink)">${eok(v)}</text><text x="${x+22}" y="${v<0?10:73}" text-anchor="middle" font-size="11" fill="var(--sub)">${['재작년','작년','올해'][i]}</text>`}).join('')}<path d="M6 ${z}H214" stroke="var(--sub)" stroke-width="1.500"/></svg>`};
const T={g:'좋아요',q:'애매해요',b:'나빠요'};
function show(d){const R=d.rows,bad=R.filter(r=>r.c==='b'),q=R.filter(r=>r.c==='q').length;
 open(`<h2>${d.name} 살펴보기</h2><div class="lkh ${bad.length?'b':q?'q':'g'}"><b>${bad.length?`${bad.map(r=>r.t).join(', ')}에서 걸려요`:q?`애매한 칸이 ${q}개예요`:'일곱 칸이 다 좋아요'}</b><span>${bad.length?'나머지가 좋아도 여기서 한 번 멈춰요.':q?'애매하면 덜 사거나 기다려요.':'그래도 틀릴 수 있어요. 손절선부터 정해요.'}</span></div>
 <div class="mxr">${R.map(r=>`<i class="${r.c}">${r.t}</i>`).join('')}</div>
 ${R.map(r=>`<section class="lk"><div class="lkt"><b>${r.t}</b><em class="${r.c}">${T[r.c]}</em></div><p>${r.m}</p>${r.h||''}${r.s?`<p class="sub">${r.s}</p>`:''}</section>`).join('')}
 <p class="sub">회사와 소식은 모두 가상이에요. 일곱 칸은 사라는 신호가 아니라 멈출 곳을 찾는 표예요.</p>
 <div class="row"><button id="lkS">공부방 종합</button><button id="lkO" class="main">차트로 돌아가기</button></div>`);
 $('lkO').onclick=close;$('lkS').onclick=()=>{close();Study.open('mix')}}
return{show,fin:f=>barS(f.op)}})();
