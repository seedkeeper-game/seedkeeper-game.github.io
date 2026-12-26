// 집과 대출. 실시간 계좌의 돈이 사는 집을 정한다. 이사는 퇴근할 때와 자정에 한 번씩
const RATE=3e-4,LIM=1e8,HOMES=[
{n:'노숙',s:'노숙',c:'1억 넘게 잃으면',d:'1억 넘게 잃어서 집이 없어졌어요. 그래도 시드는 아직 품 안에 있어요.',u:''},
{n:'5평 고시원',s:'고시원',c:'대출이 있는데 1억보다 줄면',d:'빌린 돈이 있는데 원금까지 줄었어요. 벽이 얇아서 옆방 소리가 다 들려요.',u:'벽은 얇지만 지붕이 생겼어요.'},
{n:'10평대 월세',s:'월세',c:'1억보다 줄면',d:'1억보다 줄어서 짐을 줄였어요. 1억을 되찾으면 시드 방이 다시 생겨요.',u:'옆방 소리가 안 들려요. 부엌도 생겼어요.'},
{n:'20평대 전세',s:'전세',c:'1억을 지키면',d:'1억을 지키는 동안은 이 집도, 시드 방도 그대로예요.',u:'1억을 되찾았어요. 시드 방도 다시 생겼어요.'},
{n:'20평대 매매',s:'20평대 내 집',v:'20평대 내 집',c:'수익 1억 이상',d:'첫 내 집이에요. 이제 벽에 못을 박아도 돼요.',u:'첫 내 집이에요! 이웃들이 집들이 휴지를 잔뜩 사 왔어요.'},
{n:'30평대 매매',s:'30평대 내 집',v:'30평대 내 집',c:'수익 5억 이상',d:'방이 세 개예요. 차트만 보는 방도 있어요.',u:'방이 세 개나 돼요. 차트만 보는 방도 생겼어요.'},
{n:'숲속 펜션 매매',s:'숲속 펜션',v:'숲속 펜션',c:'수익 10억 이상',d:'수영장이 있는 큰 집이에요. 주말마다 이웃이 모여 고기를 구워요.',u:'숲속의 큰 집이에요. 이웃이 다 모였어요!'}];
// 1억에서 얼마나 벌고 잃었는지로 집이 정해진다. 빌린 돈은 내 돈에서 뺀다
const tierOf=(net,debt)=>{const p=net-A0;return p>=1e9?6:p>=5e8?5:p>=1e8?4:p>=0?3:p<-1e8?0:debt>0?1:2};
const NEED=[-1e8,-1e8,-1e8,0,1e8,5e8,1e9],ro=w=>{const c=(w.charCodeAt(w.length-1)-44032)%28;return w+(c&&c!==8?'으로':'로')};
const isX=()=>{const d=new Date(Date.now()+324e5);return d.getUTCMonth()===11&&d.getUTCDate()>17&&d.getUTCDate()<27};
const roomPic=(t,r=1,cls='')=>{const s=Day.nowK().s/60,h=s/60;return pic(RM.pic(t,{min:s,fl:FL.n,xmas:isX(),r,m:h<6?'zz':['sad','sad','down','down','joy','joy','joy'][t]}),cls,HOMES[t].n+'에 사는 달수와 시드')};
const homeIc=t=>`<svg viewBox="0 0 40 40" aria-hidden="true">${RM.ic(t)}</svg>`;
const House=(()=>{let tab='in',amt=0;
// 집 화면. v를 주면 그 집을 구경한다
function sheet(v){const S=Day.S,has=!!(S&&S.live),net=has?Day.total():A0,debt=has?S.debt||0:0,cur=has?S.home:3,t=v===undefined?cur:v,p=net-A0,nx=tierOf(net,debt),y=v===undefined?0:$('body').scrollTop;
 open(`<figure class="end rm">${roomPic(t,net/A0)}<span class="tag">${homeIc(t)}${t===cur?'지금 사는 집':'구경하는 중'}</span></figure>
 <div><h2>${HOMES[t].n}</h2><p>${HOMES[t].d}</p></div>
 ${has?`<div class="trio"><div>내 돈<b>${won(net)}</b></div><div>1억에서<b class="${cl(p)}">${pw(p)}</b></div><div>빌린 돈<b>${won(debt)}</b></div></div>
 ${nx!==cur?`<div class="tip mv"><b>${nx?`지금 퇴근하면 ${ro(HOMES[nx].v||HOMES[nx].n)} 이사해요`:'지금 퇴근하면 집이 없어져요'}</b>이사는 퇴근할 때와 자정에 정해져요.</div>`:''}
 <div class="row"><button id="hl">대출받기</button><button id="hp" ${debt?'':'disabled'}>갚기</button></div>`:'<div class="tip"><b>아직 이사 전이에요</b>실시간 단타를 시작하면 이 집에서 살게 돼요. 다른 집은 아래에서 구경할 수 있어요.</div>'}
 <h3>어떤 집에 살게 될까</h3><ul class="lad">${[6,5,4,3,2,1,0].map(k=>{const q=NEED[k]-p;return`<li><button data-h="${k}" aria-pressed="${k===t}">${homeIc(k)}<span>${HOMES[k].n}<small>${HOMES[k].c}</small></span><b>${has&&k===cur?'지금':has&&k>2&&q>0?`${won(q)} 더`:''}</b></button></li>`}).join('')}</ul><p class="sub">집을 누르면 구경할 수 있어요.</p>
 ${has&&cur===0?'<button id="hr">1억으로 다시 시작</button>':''}<button id="hx" class="main">닫기</button>`);$('body').scrollTop=0;
 $('body').querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>sheet(+b.dataset.h));$('hx').onclick=close;if(has){$('hl').onclick=()=>loan('in');$('hp').onclick=()=>loan('out');if(cur===0){let sure=0;$('hr').onclick=()=>{if(!sure){sure=1;$('hr').textContent='정말요? 한 번 더 누르기';return}Day.reset()}}}}
// 야금은행
function loan(k){if(k&&k!==tab){tab=k;amt=0}const S=Day.S,net=Day.total(),d=S.debt||0,room=Math.max(0,LIM-d),out=tab==='out',max=out?Math.min(d,Math.floor(S.cash)):net<0?0:room,op=[1e7,3e7,5e7].filter(x=>x<max);if(max>0)op.push(max);if(!op.includes(amt))amt=op[0]||0;const af=out?d-amt:d+amt,it=x=>won(Math.round(x*RATE));
 open(`<figure class="end">${pic(cut({w:360,place:'bank',m:out?'joy':d?'sad':'nerv',guest:'coon',gm:out?'smug':'eat',r:net/A0}))}</figure><h2>야금은행</h2>
 <div class="seg" role="group"><button data-k="in" aria-pressed="${!out}">빌리기</button><button data-k="out" aria-pressed="${out}">갚기</button></div>
 <div class="trio two"><div>지금 빌린 돈<b>${won(d)}</b></div><div>${out?'가진 현금':'더 빌릴 수 있는 돈'}<b>${won(out?S.cash:net<0?0:room)}</b></div></div>
 ${amt?`<div class="row wrap">${op.map(x=>`<button class="chip" data-a="${x}" aria-pressed="${x===amt}">${x===max?(out&&max===d?'전부 ':out?'현금 전부 ':'한도까지 '):''}${won(x)}</button>`).join('')}</div>
 <div class="tip"><b>${won(amt)}${out?'을 갚으면':'을 빌리면'}</b>${out?`빌린 돈 ${won(d)} → ${won(af)}<br>`:`쓸 수 있는 현금 ${won(S.cash)} → ${won(S.cash+amt)}<br>`}하루 이자 ${it(d)} → ${it(af)}</div>
 ${out?'':'<p class="sub">이자는 하루 0.03%, 매일 자정에 빠져나가요. 빌린 돈이 있을 때 내 돈이 1억보다 줄면 5평 고시원으로 이사해요.</p>'}<button id="lgo" class="main">${won(amt)} ${out?'갚기':'빌리기'}</button>`:`<div class="tip"><b>${out?(d?'갚을 현금이 없어요':'갚을 돈이 없어요'):net<0?'지금은 빌릴 수 없어요':'한도까지 다 빌렸어요'}</b>${out?(d?'주식을 팔면 현금이 생겨요.':'빚이 없는 게 제일 편해요.'):net<0?'야금이가 “집 주소부터 적어 주세요”라고 해요. 내 돈이 0원보다 많아지면 다시 빌릴 수 있어요.':'야금은행은 1억원까지만 빌려줘요.'}</div>`}
 <button id="lbk2">집으로 돌아가기</button>`);
 $('body').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>loan(b.dataset.k));$('body').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{amt=+b.dataset.a;loan()});$('lbk2').onclick=()=>sheet();if(amt)$('lgo').onclick=()=>{out?Day.repay(amt):Day.borrow(amt);amt=0;sheet()}}
// 이삿날. 옛집에서 새집으로
function moved(then){const S=Day.S,m=S.mv;S.mv=null;Day.save();if(!m)return then&&then();const h=HOMES[m.to],up=m.to>m.from,r=Day.total()/A0,tg=(t,x)=>`<span class="tag">${homeIc(t)}${x}</span>`,q=still();
 open(`<figure class="end rm" id="mvf">${q?roomPic(m.to,r)+tg(m.to,'새집'):roomPic(m.from,r)+tg(m.from,'짐 싸는 중')}</figure><h2 class="c">${m.to?`${ro(h.v||h.n)} 이사했어요`:'집이 없어졌어요'}</h2><p class="c">${up&&h.u||h.d}</p>${up?'':`<p class="sub c">${m.to===3?'':m.to===2?'1억보다 줄어든 채로 하루를 마쳤어요.':m.to===1?'빚이 있는 채로 1억보다 줄었어요.':m.to===0?'잃은 돈이 1억을 넘었어요.':'수익이 줄어서 집을 옮겼어요.'}</p>`}<button id="ok" class="main">${then?'오늘 일지 보기':'새집 둘러보기'}</button>`);
 if(m.to===0&&!then)$('ok').textContent='둘러보기';if(!q)setTimeout(()=>{const f=$('mvf');if(f){f.innerHTML=roomPic(m.to,r,'pop')+tg(m.to,m.to?'새집':'오늘 밤')}},1100);$('ok').onclick=()=>then?then():sheet()}
return{sheet,loan,moved}})();
$('dlg').addEventListener('close',()=>{if(mode==='home'&&!$('dlg').open)home()});
