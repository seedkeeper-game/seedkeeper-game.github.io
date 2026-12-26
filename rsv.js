// 예약 주문. 값을 정해 걸어 두면 그 값에 닿을 때 저절로 사고판다. 세 가지 모드가 함께 쓴다
// get()이 돌려주는 값: i, p(지금 값), cash, cap(한 번에 사는 돈), have, avg, refs[[이름,값]], list[], add(o), del(id), rule(살 때 따라붙는 원칙), free(한 번에 걸 수 있는 수)
const Rsv=(()=>{let get=null,b=1,px=0,k=.25,tm=0;const MAX=10;
const snap1=x=>{const t=tick(x);return Math.max(t,Math.round(x/t)*t)},diff=(a,p)=>{const r=a/p-1;return Math.abs(r)<5e-6?'지금 값과 같아요':`지금보다 ${sg(r,2)}`};
// 주문 한 줄을 말로 풀기
const word=(o,q)=>o.b?(o.up?`${num(o.p)}원을 넘어서면 ${q}주를 사요`:`${num(o.p)}원까지 내려오면 ${q}주를 사요`):(o.up?`${num(o.p)}원까지 오르면 ${q}주를 팔아요`:`${num(o.p)}원까지 내려가면 ${q}주를 팔아요`);
const qty=x=>b?Math.floor(Math.min(x.cash*k,x.cap||1e18)/(px*(1+FB))):x.have?(k===1?x.have:Math.max(1,Math.floor(x.have*k))):0;
function row(o,p,del){const r=o.p/p-1;return`<li><span><i class="${o.b?'up':'dn'}">${o.b?'예약매수':'예약매도'}</i> ${SP[o.i].name}<small>${num(o.q)}주 × ${num(o.p)}원 · ${Math.abs(r)<5e-6?'곧 체결돼요':`${(Math.abs(r)*100).toFixed(2)}% ${r>0?'더 오르면':'더 내리면'} 체결`}</small></span>${del?`<button data-x="${o.id}">취소</button>`:''}</li>`}
function show(f,side){get=f;const x=get();b=side===undefined?(x.have?b:1):side;px=0;k=b?.25:1;draw()}
function draw(keep){const x=get(),s=SP[x.i],y=keep?$('body').scrollTop:0;if(!px)px=snap1(x.p*(b?.98:1.02));const q=qty(x),up=px>x.p,same=px===x.p,o={b,up,p:px},full=x.list.length>=MAX,ok=q>0&&!same&&!full,refs=x.refs.filter(r=>r[1]&&snap1(r[1])!==x.p);
 open(`<div class="row ah"><h2>예약 주문</h2><span class="sub">${s.name} 지금 ${num(x.p)}원</span></div>
 <div class="seg" role="group"><button data-s="1" aria-pressed="${!!b}">예약매수</button><button data-s="0" aria-pressed="${!b}">예약매도</button></div>
 <div class="stp"><button data-t="-1" aria-label="한 호가 내리기">−</button><label><input id="rpx" inputmode="numeric" autocomplete="off" aria-label="예약할 값" value="${num(px)}">원<small id="rdf">${diff(px,x.p)}</small></label><button data-t="1" aria-label="한 호가 올리기">+</button></div>
 <div class="row wrap">${(b?[-1,-2,-3,-5,2]:[1,2,3,5,-2]).map(r=>`<button class="chip" data-r="${r}" aria-pressed="${snap1(x.p*(1+r/100))===px}">${r>0?'+':''}${r}%</button>`).join('')}</div>
 ${refs.length?`<div class="row wrap">${refs.map((r,j)=>`<button class="chip rf" data-j="${j}" aria-pressed="${snap1(r[1])===px}">${r[0]}<small>${num(snap1(r[1]))}</small></button>`).join('')}</div>`:''}
 <div class="row">${[.1,.25,.5,1].map(z=>`<button class="chip" data-k="${z}" aria-pressed="${k===z}">${z===1?'전부':z*100+'%'}</button>`).join('')}</div>
 <div class="tip" id="rtp">${!b&&!x.have?`<b>팔 주식이 없어요</b>${s.name}을 먼저 사야 예약매도를 걸 수 있어요.`:same?'<b>지금 값과 같아요</b>바로 사고팔려면 차트 화면의 사기, 팔기를 눌러요.':full?`<b>예약은 ${MAX}개까지 걸 수 있어요</b>아래에서 하나를 취소하면 새로 걸 수 있어요.`:q<1?`<b>살 돈이 모자라요</b>${b&&x.cap&&x.cap<x.cash*k?`내 원칙에서 한 번에 ${won(x.cap)}까지만 사기로 했어요.`:'비율을 높이거나 값을 낮춰 보세요.'}`:`<b>${word(o,num(q))}</b>${won(q*px)}어치${b?`예요. ${up?'오르는 걸 따라가니 한 호가 비싸게 사져요. ':''}${x.rule?`사지면 내 원칙(${x.rule})이 저절로 걸려요.`:''}`:x.avg?` · 산 값에서 <span class="${cl(px-x.avg)}">${sg(px/x.avg-1,2)}</span>`:''}`}</div>
 <button id="rgo" class="${b?'buy':'sell'}"${ok?'':' disabled'}>${b?'예약매수':'예약매도'} 걸기</button>
 ${x.list.length?`<h3>걸어 둔 예약 ${x.list.length}개</h3><ul class="log ol">${x.list.map(o=>row(o,x.at(o.i),1)).join('')}</ul>`:''}<p class="sub">${x.foot}</p><button id="rcl">닫기</button>`);
 $('body').scrollTop=y;const B=$('body'),set=v=>{px=snap1(Math.max(1,v));draw(1)};
 B.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{b=+e.dataset.s;px=0;k=b?.25:1;draw(1)});B.querySelectorAll('[data-r]').forEach(e=>e.onclick=()=>set(x.p*(1+e.dataset.r/100)));B.querySelectorAll('[data-j]').forEach(e=>e.onclick=()=>set(refs[+e.dataset.j][1]));B.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>{k=+e.dataset.k;draw(1)});
 B.querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>set(px+tick(+e.dataset.t<0?px-1:px)*e.dataset.t));$('rpx').onfocus=e=>e.target.select();$('rpx').onchange=e=>{const v=+e.target.value.replace(/[^0-9]/g,'');v?set(v):draw(1)};$('rpx').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
 B.querySelectorAll('[data-x]').forEach(e=>e.onclick=()=>{x.del(e.dataset.x);draw(1)});$('rcl').onclick=close;$('rgo').onclick=()=>{const v=get(),n=qty(v);if(n<1||px===v.p)return draw(1);v.add({id:Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),i:v.i,b,q:n,p:px,up:px>v.p?1:0});close()}}
return{show,row,word}})();
