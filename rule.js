// 내 원칙. 살 때마다 저절로 따라붙는 기본 원칙과, 가진 주식마다 따로 정한 원칙을 고친다. '바꾸기'를 눌러야 적용된다
// r: {stop:'no'|'ma'|'be'|'px'|퍼센트, ml 선, mb 봉, sp 값, ln 며칠 저점('lo'일 때), bm 절반 판 뒤 손절을 본전으로, by 따라 하는 원칙, tgt:'no'|'prev'|'px'|퍼센트, tp 값, half, sn 손절 설명, tn 익절 설명, cap 한 번에 사는 돈, memo 한마디}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const RL={s:r=>r.stop==='no'?'안 함':r.stop==='ma'?`${r.ml||20}선 ${r.mb||6}봉`:r.stop==='be'?'본전':r.stop==='lo'?`${r.ln||10}일 저점`:r.stop==='px'?num(r.sp)+'원':`-${r.stop}%`,t:r=>r.tgt==='no'?'안 함':r.tgt==='prev'?'전고점':r.tgt==='px'?num(r.tp)+'원':`+${r.tgt}%`,h:r=>r.tgt==='no'?'':r.half?r.bm?' 절반 뒤 본전':' 절반':' 전부',a:r=>`손절 ${RL.s(r)} · 익절 ${RL.t(r)}${RL.h(r)}${r.xs&&r.xs.length?` · 조건 ${r.xs.length}개`:''}`};
// x: {first, intro, go, plan, held()=>[{i,q,avg,p,r,own,sp,tp}], hi(i), ma(i,n), save(sc,D,all), reset(i), log[], done()}
const noteOf=r=>(r.xs||[]).map(c=>`<span class="nt"><i>${c.x==='s'?'손절':'익절'} 추가</i>${CD0.full(c)}</span>`).join('')+(r.by&&masterOf(r.by)?`<span class="nt"><i>따라 하는 원칙</i>${masterOf(r.by).n}</span>`:'')+[['손절',r.sn],['익절',r.tn]].filter(x=>x[1]).map(x=>`<span class="nt"><i>${x[0]} 조건</i>${esc(x[1])}</span>`).join('');
const Rule=(()=>{let x=null,D=null,B='',sc=-1,cu={},all=true,more=false,got='';const FEE=(FB+FS)*100,isN=v=>!isNaN(+v)&&v!=='';
const norm=r=>{const o={stop:r.stop,tgt:r.tgt,half:!!r.half};if(r.stop==='ma'){if(r.ml&&r.ml!==20)o.ml=r.ml;if(r.mb&&r.mb!==6)o.mb=r.mb}if(r.stop==='px')o.sp=r.sp;if(r.stop==='lo')o.ln=r.ln||10;if(r.tgt==='px')o.tp=r.tp;if(r.bm&&r.half&&r.tgt!=='no')o.bm=1;const M0=r.by&&masterOf(r.by);if(M0&&M0.r.stop===r.stop&&(r.stop!=='lo'||M0.r.ln===o.ln)&&(r.stop!=='ma'||(M0.r.ml||20)===(r.ml||20)&&(M0.r.mb||6)===(r.mb||6))&&M0.r.tgt===r.tgt&&(r.tgt==='no'||M0.r.half===o.half&&!!M0.r.bm===!!o.bm))o.by=r.by;if(r.xs&&r.xs.length)o.xs=r.xs;if(r.sn)o.sn=r.sn;if(r.tn)o.tn=r.tn;if(sc<0){if(r.cap)o.cap=r.cap;if(r.memo)o.memo=r.memo}return o};
const key=()=>JSON.stringify(norm(D)),me=()=>sc<0?null:x.held().find(h=>h.i===sc),px1=v=>{const t=tick(v);return Math.max(t,Math.round(v/t)*t)};
const masterName=k=>{const m=masterOf(k);return m?m.n:''};
function load(){const h=me();if(sc>=0&&!h)sc=-1;D={...(sc<0?x.plan:h.r)};B=key();cu={};got=''}
function show(c,scope){x=c;sc=scope===undefined?-1:scope;all=true;load();more=!!(x.plan.cap||x.plan.memo);draw()}
const chip=(k,v,t,on,c='')=>`<button class="chip ${c}" data-k="${k}" data-v="${v}" aria-pressed="${!!on}">${t}</button>`;
const step=(id,v,u,t)=>`<div class="stp"><button data-t="${id}" data-d="-1" aria-label="줄이기">−</button><label><input id="${id}" inputmode="decimal" autocomplete="off" value="${v}"${u==='원'?' class="w"':''}>${u}<small>${t}</small></label><button data-t="${id}" data-d="1" aria-label="늘리기">+</button></div>`;
const wr=(id,v,p)=>`<label class="wr"><span>${id==='uSn'?'손절':'익절'} 조건 설명 <small class="sub">직접 판단할 때 볼 메모</small></span><textarea id="${id}" rows="2" maxlength="200" placeholder="${p}">${esc(v||'')}</textarea></label>`;
const far=(a,h)=>`지금보다 ${sg(a/h.p-1,2)}<br>산 값보다 ${sg(a/h.avg-1,2)}`;
const pl=(a,q,h)=>pw(Math.round((a*(1-FS)-h.avg*(1+FB))*q));
// 저장하면 어떻게 되는지 미리 말해 준다
function tip(){const h=me(),n=isN(D.stop)?+D.stop:0,m=isN(D.tgt)?+D.tgt:0;if(!h){const L=n+FEE,G=m-FEE,T=(a,b,w)=>`<div class="tip${w?' mv':''}"><b>${a}</b>${b}</div>`;
  if(D.stop==='no'&&!(D.xs||[]).some(c=>c.x==='s'))return T('손절선이 없어요','산 뒤로 계속 내려가도 저절로 팔리지 않아요. 어디까지 잃을지는 아무도 몰라요.',1);
  if(m&&G<=0)return T('익절선이 너무 가까워요',`수수료와 세금이 ${FEE.toFixed(2)}%라서 익절해도 남는 게 없어요.`,1);
  if(D.stop==='no')return T('더한 조건으로만 손절해요','조건이 맞을 때까지는 얼마나 내려가도 저절로 팔리지 않아요.');
  if(D.stop==='ma')return T('선을 깨고 내려가야 팔려요',`5분봉이 ${D.ml||20}선 아래에서 ${D.mb||6}봉 이어지면 전부 팔아요. 얼마를 잃을지는 살 때 선에서 얼마나 떨어져 있는지에 달렸어요.`);
  if(D.stop==='lo')return T('바닥이 깨지면 팔려요',`살 때 최근 ${D.ln||10}일의 최저가 바로 아래에 걸리고, 날마다 다시 재서 위로만 올라가요. 살 때 바닥에서 멀수록 더 크게 잃을 수 있어요.`);
  if(D.tgt==='no')return T(`틀리면 약 -${L.toFixed(1)}%`,'익절선이 없으니 언제 팔지는 직접 정해요. 수수료와 세금까지 넣은 값이에요.');
  if(D.tgt==='prev')return T(`틀리면 약 -${L.toFixed(1)}%`,'전고점까지 남은 거리가 이보다 짧으면, 맞아도 버는 돈이 더 적어요. 사기 전에 차트에서 재 봐요.');
  if(D.half)return T(`맞으면 절반을 약 +${G.toFixed(1)}%에`,`나머지 절반은 손절선에 닿거나 직접 팔 때까지 들고 가요. 틀리면 약 -${L.toFixed(1)}%예요.`);
  return T(`10번 사서 ${Math.ceil(L/(L+G)*10-1e-9)}번은 맞아야 본전`,`맞으면 약 +${G.toFixed(1)}%, 틀리면 약 -${L.toFixed(1)}%예요. 수수료와 세금까지 넣은 값이에요.`)}
 const[s,t]=x.lines(sc,D),L=[];let w=0;
 if(D.stop==='no')L.push('손절선 없이 들고 가요.');else if(D.stop==='ma'){const v=x.ma(sc,D.ml||20);L.push(`손절: 5분봉이 ${D.ml||20}선${v?`(지금 ${num(Math.round(v))}원)`:''} 아래에서 ${D.mb||6}봉 이어지면 전부 팔아요.`)}else if(s>=h.p){w=1;L.push(`손절: 지금 값이 이미 ${num(Math.round(s))}원 아래예요. <b class="in">바꾸면 바로 팔려요.</b>`)}else L.push(`손절: ${num(Math.round(s))}원, 지금보다 ${sg(s/h.p-1,2)}. 약 <span class="${cl(s-x.be(sc))}">${pl(s,h.q,h)}</span>`);
 if(D.tgt==='no')L.push('익절선 없이 들고 가요.');else if(!t)L.push(D.tgt==='prev'?'익절: 지금보다 높은 고점이 없어서 걸리지 않아요.':'익절: 이미 한 번 팔려서 다시 걸리지 않아요.');else if(t<=h.p){w=1;L.push(`익절: 지금 값이 이미 ${num(Math.round(t))}원을 넘었어요. <b class="in">바꾸면 바로 팔려요.</b>`)}else{const q=D.half&&h.q>1?Math.ceil(h.q/2):h.q;L.push(`익절: ${num(Math.round(t))}원, 지금보다 ${sg(t/h.p-1,2)}. ${num(q)}주 약 <span class="${cl(t-x.be(sc))}">${pl(t,q,h)}</span>`)}
 return`<div class="tip${w?' mv':''}"><b>이렇게 걸려요</b>${L.map(a=>`<div>${a}</div>`).join('')}</div>`}
const head=h=>`${num(h.q)}주 · 산 값 ${num(Math.round(h.avg))}원 · 지금 ${num(h.p)}원 <b class="in ${cl(Math.round((h.p/h.avg-1)*1e4))}">${sg(h.p/h.avg-1,2)}</b>`;
// ── 조건 더하기 ── 손절과 익절 아래에 하나씩. 누르면 그 자리에서 고르는 칸이 열린다
function conds(s){const L=(D.xs||[]).map((c,i)=>({c,i})).filter(o=>o.c.x===s),A=cu.add&&cu.add.x===s?cu.add:null,nm=s==='s'?'손절':'익절';
 const rows=L.map(o=>`<li><button data-ce="${o.i}"><span>${CD0.name(o.c)}<small>${o.c.h?'절반만':'전부'} 팔기</small></span></button><button data-cx="${o.i}" aria-label="${CD0.name(o.c)} 조건 빼기">빼기</button></li>`).join('');
 const ch=(k,v,t,on)=>`<button class="chip" data-cv="${k}|${v}" aria-pressed="${!!on}">${t}</button>`;
 return`${L.length?`<ul class="cds">${rows}</ul>`:''}${A?`<div class="cadd"><b>${cu.at===undefined?`${nm} 조건 추가`:`${nm} 조건 고치기`}</b>${CD0.parts(A).map((q,j)=>`${j?`<div class="and"><b>그리고 동시에</b><button data-cr="${j}">빼기</button></div>`:''}<div class="opt" role="group">${Object.entries(CD0.K).map(([k,z])=>`<button class="chip" data-ck="${j}|${k}" aria-pressed="${q.k===k}">${z.n}</button>`).join('')}</div>
 ${CD0.K[q.k].st?step('uXv'+j,q.v,'%',q.k==='trail'?'산 뒤 고점에서 이만큼 내려오면':`산 값에서 이만큼 ${s==='s'?'내리면':'오르면'}`):''}
 ${(CD0.K[q.k].o||[]).map(([t,f,...v])=>`<div class="row"><span class="lb">${t}</span>${(v.length?v:CD0.TF).map(([a,b])=>ch(j+'|'+f,a,b,q[f]===a)).join('')}</div>`).join('')}`).join('')}
 ${(A.a||[]).length<2?'<button id="cAnd" class="cnew">+ 동시에 맞아야 할 조건</button>':''}
 <div class="row"><span class="lb">얼마나</span>${ch('h',1,'절반',A.h)}${ch('h',0,'전부',!A.h)}</div>
 <p class="sub">${CD0.multi(A)?`<b>아래가 ${A.a.length>1?'셋 다':'둘 다'} 맞는 순간 팔아요.</b>${CD0.parts(A).map(q=>`<br>· ${CD0.J[q.k](q)}`).join('')}<br>${A.a.length>1?'셋':'둘'} 중 하나만 맞으면 안 팔아요. 이미 다 맞아 있으면, 한 번 풀렸다가 다시 맞을 때예요.`:CD0.K[A.k].w(A)}${s==='t'&&A.k!=='pct'&&A.k!=='bb'?' 수수료까지 빼고 벌고 있을 때만요.':''}${A.h?' 한 종목에 한 번만 걸려요.':''}</p>
 <div class="row"><button id="cNo">취소</button><button id="cOk" class="main">${cu.at===undefined?'이 조건 넣기':'이 조건으로'}</button></div></div>`:(D.xs||[]).length<8?`<button class="cnew" data-cn="${s}">+ ${nm} 조건 추가</button>`:'<p class="sub">조건은 모두 8개까지 넣을 수 있어요.</p>'}`}
// 이름난 트레이더의 원칙 고르기. 고르면 원칙 창에 담기고, '이렇게 바꾸기'를 눌러야 내 원칙이 된다
let pg='';
function pick(){const h=me(),by=norm(D).by,own=(D.sn||D.tn)&&!MASTER.some(m=>m.r.sn===D.sn&&m.r.tn===D.tn),pv=sc<0&&x.prev;if(!pg)pg=by?masterOf(by).g:({1:'1',5:'5',15:'60',60:'60',d:'d',w:'d',m:'d'})[x.tf]||'5';const G0=PG.find(g=>g[0]===pg);
 open(`<h2>따라 할 원칙 고르기</h2><p>지금 보는 봉에 맞는 걸 고르세요. 고르면 ${h?`<b>${SP[sc].name}</b>의`:'내'} 원칙에 담기고, 숫자는 내 마음대로 고칠 수 있어요.</p>${own?'<p class="sub">지금 적어 둔 손절·익절 설명은 고른 원칙의 설명으로 바뀌어요.</p>':''}
 ${pv?`<div class="rl"><div><b>직전 내 원칙</b>${RL.a(x.prev)}${noteOf(x.prev)}</div><button data-m="prev">되돌리기</button></div>`:''}
 <div class="opt o4" role="group" aria-label="어느 봉">${PG.map(g=>`<button class="chip" data-pg="${g[0]}" aria-pressed="${g[0]===pg}">${g[0]==='60'?'15·60분':g[1]}</button>`).join('')}</div>
 <p class="sub">${G0[2]}${x.live?'':pg==='60'||pg==='d'?' <b>4분 연습은 하루면 끝나서 실시간 장에 더 맞아요.</b>':''}</p>
 <ul class="ms">${MASTER.filter(m=>m.g===pg).map(m=>`<li><h3>${m.n}${m.k===by?' <i>따라 하는 중</i>':''}</h3><p class="sub">${m.w}</p><p class="q">${m.say}</p><ul>${m.pt.map(t=>`<li><b>${t[0]}</b> ${t[1]}</li>`).join('')}</ul><div class="tip"><b>${RL.a(m.r)}</b>${m.fit}</div><button class="main" data-m="${m.k}">이 원칙 따라 하기</button></li>`).join('')}</ul>
 <p class="sub">널리 공개된 방법을 게임의 움직임에 맞게 줄인 거예요. 퍼센트는 이 게임에서 고른 값이고, 본인들이 이 게임을 만들거나 추천한 건 아니에요. 따라 한다고 꼭 버는 것도 아니에요. 그림으로 배우려면 차트 공부방에서 같은 이름을 찾아보세요.</p><button id="uNo">원칙 수정으로 돌아가기</button>`);
 $('uNo').onclick=()=>draw();$('body').querySelectorAll('[data-pg]').forEach(b=>b.onclick=()=>{pg=b.dataset.pg;pick()});$('body').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=masterOf(b.dataset.m),s=m?m.r:x.prev,mine=(D.xs||[]).filter(c=>!MXS.has(JSON.stringify(c)));D={stop:s.stop,ml:s.ml,mb:s.mb,sp:s.sp,ln:s.ln,tgt:s.tgt,tp:s.tp,half:s.half,bm:s.bm,xs:m?[...mine,...(s.xs||[]).map(c=>({...c}))]:s.xs,sn:s.sn,tn:s.tn,by:m?m.k:s.by,cap:m?D.cap:s.cap,memo:m?D.memo:s.memo};cu={};all=false;got=m?m.n:'직전 내 원칙';draw()})}
const at=j=>j?cu.add.a[j-1]:cu.add,part=k=>({k,...CD0.K[k].d});
// 고르던 조건을 원칙에 담는다. 똑같은 조건은 두 번 넣지 않는다
function addC(q){const c=cu.add,L=(D.xs||[]).slice();if(cu.at!==undefined)L.splice(cu.at,1,c);else L.push(c);D.xs=L.filter((a,i)=>L.findIndex(b=>CD0.name(a)===CD0.name(b)&&a.x===b.x)===i);cu.add=null;cu.at=undefined;if(q!==1)draw(1)}
function draw(keep){const y=keep?$('body').scrollTop:0,h=me();if(sc>=0&&!h){load();return draw()}const H=x.held(),f=x.first,ch=key()!==B||!!cu.add,cs=h?D.stop==='px'||isN(D.stop)&&!['1','2','3'].includes(D.stop):isN(D.stop)&&(cu.s||!['1','2','3'].includes(D.stop)),ct=h?D.tgt==='px'||isN(D.tgt)&&!['1','2','3'].includes(D.tgt):isN(D.tgt)&&(cu.t||!['1','2','3'].includes(D.tgt)),cc=D.cap&&(cu.c||![1e6,5e6,1e7,3e7].includes(D.cap)),hi=x.hi(h?sc:x.sel),fr=H.filter(o=>!o.own),mv=ch&&sc<0&&fr.length&&(JSON.stringify({...norm(D),cap:0,memo:0,sn:0,tn:0,by:0})!==JSON.stringify({...JSON.parse(B),cap:0,memo:0,sn:0,tn:0,by:0}));
 open(`${f?x.intro:`<div class="row ah"><h2>원칙 수정</h2><span class="sub">언제든 고칠 수 있어요</span></div>`}
 ${!f&&H.length?`<div class="row wrap scp" role="group" aria-label="무엇을 고칠까"><button class="chip" data-s="-1" aria-pressed="${sc<0}">기본 원칙</button>${H.map(o=>`<button class="chip" data-s="${o.i}" aria-pressed="${sc===o.i}">${svg(food(SP[o.i].art,'ok'),'-6 -6 112 112')}${SP[o.i].s}</button>`).join('')}</div>`:''}
 <p>${h?`<b class="nm">${SP[sc].name}${h.own?' <i>따로 정한 원칙</i>':''}</b><span id="uHd">${head(h)}</span>`:`${f?'먼저 내 원칙부터 정해요. ':''}살 때마다 손절과 익절이 저절로 걸려요. 그 값에 닿으면 <strong>누르지 않아도 팔려요.</strong>`}</p>
 <button id="uMs" class="mst"><span>따라 할 원칙 고르기<small>1분봉, 5분봉, 15·60분봉, 일봉에 맞게 따로</small></span>›</button>${got?`<div class="tip"><b>${got===masterName(D.by)?got+' 원칙':got}을 담았어요</b>${f?'그대로 시작하거나':'아래 버튼을 눌러야 내 원칙이 돼요.'} 숫자와 설명은 ${f?'고칠':'마음대로 고칠'} 수 있어요.</div>`:''}
 <h3>손절 <small class="sub">잃을 때 멈추는 선</small></h3><div class="opt o4" role="group">${chip('stop','no','안 함',D.stop==='no')}${['1','2','3'].map(k=>chip('stop',k,`-${k}%`,D.stop===k&&!cs)).join('')}${h?chip('stop','be','본전',D.stop==='be'):''}${chip('stop','ma',D.stop==='ma'?RL.s(D):'20선 6봉',D.stop==='ma')}${chip('stop','lo',D.stop==='lo'?RL.s(D):'며칠 저점',D.stop==='lo')}${chip('stop','c','직접',cs)}</div>
 ${cs?h?step('uSp',num(D.stop==='px'?D.sp:px1(h.avg*(1-D.stop/100))),'원',far(D.stop==='px'?D.sp:px1(h.avg*(1-D.stop/100)),h)):step('uSp',D.stop,'%','산 값에서 이만큼 내리면 전부 팔아요'):''}
 ${D.stop==='ma'?`<div class="row"><span class="lb">어느 선</span>${[5,20,60].map(k=>chip('ml',k,k+'선',(D.ml||20)===k)).join('')}</div><div class="row"><span class="lb">몇 봉</span>${[1,3,6,10].map(k=>chip('mb',k,k+'봉',(D.mb||6)===k)).join('')}</div>`:''}
 ${D.stop==='lo'?`<div class="row"><span class="lb">며칠</span>${[5,10,20].map(k=>chip('ln',k,k+'일',(D.ln||10)===k)).join('')}</div>`:''}
 ${conds('s')}
 ${wr('uSn',D.sn,'예: 거래량이 터지면서 20선을 깨면 안 기다리고 판다')}
 <h3>익절 <small class="sub">벌 때 챙기는 선</small></h3><div class="opt" role="group">${chip('tgt','no','안 함',D.tgt==='no')}${['1','2','3'].map(k=>chip('tgt',k,`+${k}%`,D.tgt===k&&!ct)).join('')}${chip('tgt','prev','전고점',D.tgt==='prev')}${chip('tgt','c','직접',ct)}</div>
 ${ct?h?step('uTp',num(D.tgt==='px'?D.tp:px1(h.avg*(1+D.tgt/100))),'원',far(D.tgt==='px'?D.tp:px1(h.avg*(1+D.tgt/100)),h)):step('uTp',D.tgt,'%','산 값에서 이만큼 오르면 팔아요'):''}
 ${D.tgt==='no'?'':`<div class="row" role="group">${chip('half','1','절반만 팔기',D.half)}${chip('half','','전부 팔기',!D.half)}</div>${D.half?`<div class="row">${chip('bm','1','절반 판 뒤 손절을 본전으로',D.bm)}</div>`:''}`}
 ${D.tgt==='prev'?`<p class="sub">전고점은 지금보다 위에 있는 가장 가까운 고점이에요. ${eun(SP[h?sc:x.sel].name)} ${hi?`${hi[1]} ${num(hi[0])}원.`:'지금이 가장 높은 곳이라 걸리지 않아요.'}</p>`:''}
 ${conds('t')}
 ${wr('uTn',D.tn,'예: 5분봉이 정배열이면 남은 절반은 더 들고 간다')}<p class="sub">설명은 나만 보는 메모예요. 저절로 팔리게 하려면 “조건 추가”로 넣어 주세요.</p>
 <div id="uTip">${tip()}</div>
 ${sc<0?`<details class="mr"${more?' open':''}><summary>더 정하기 <span class="sub">한 번에 사는 돈 · 나에게 한마디</span></summary><div class="in2"><h3>한 번에 사는 돈</h3><div class="opt" role="group">${chip('cap','0','안 정함',!D.cap)}${[1e6,5e6,1e7,3e7].map(k=>chip('cap',k,num(k/1e4)+'만',D.cap===k&&!cc)).join('')}${chip('cap','c','직접',cc)}</div>${cc?step('uCp',num(D.cap/1e4),'만원','한 번 살 때 이보다 많이 사지 않아요'):'<p class="sub">정해 두면 ‘전부’를 골라도 그만큼까지만 사요.</p>'}<h3>나에게 한마디</h3><input id="uMm" class="mm" maxlength="40" autocomplete="off" placeholder="예: 급할수록 1분만 더 보자" value="${esc(D.memo||'')}" aria-label="나에게 한마디"><p class="sub">장에 들어올 때, 그리고 욱하거나 따라 샀을 때 달수가 읽어 줘요.</p></div></details>`:''}
 ${mv?`<label class="ck"><input type="checkbox" id="uAl"${all?' checked':''}><span>지금 가진 ${fr.map(o=>SP[o.i].s).join(', ')}에도 같이 적용<small class="sub">끄면 앞으로 사는 것부터 바뀌어요.</small></span></label>`:''}
 ${!f&&h&&h.own?'<button id="uRs">기본 원칙으로 되돌리기</button>':''}
 ${!f&&x.log.length?`<details class="mr"><summary>원칙을 고친 기록 <span class="sub">${x.log.length}번</span></summary><ul class="log">${x.log.slice(0,12).map(a=>`<li class="dy"><span>${a.t.map(esc).join('<br>')}<small>${a.w}</small></span></li>`).join('')}</ul></details>`:''}<div class="ft">${f?'':`<button id="uNo">${ch?'그만두기':'닫기'}</button>`}<button id="${f?'ok':'uOk'}" class="main"${f||ch?'':' disabled'}>${f?x.go:!ch?'바꾼 게 없어요':h?`${SP[sc].s}만 바꾸기`:'이렇게 바꾸기'}</button></div>`);
 $('body').scrollTop=y;const Q=(s,f)=>$('body').querySelectorAll(s).forEach(f),re=()=>draw(1);
 Q('[data-s]',b=>b.onclick=()=>{sc=+b.dataset.s;load();draw()});Q('.mr',e=>e.ontoggle=()=>{if(e.querySelector('#uMm'))more=e.open});
 Q('[data-k]',b=>b.onclick=()=>{const{k,v}=b.dataset,h=me();if(k==='half')D.half=!!v;else if(k==='bm')D.bm=D.bm?0:1;else if(k==='ml'||k==='mb'||k==='ln')D[k]=+v;else if(k==='cap'){cu.c=v==='c';D.cap=v==='c'?D.cap||2e6:+v}
  else if(v!=='c'){D[k]=v;cu[k[0]]=0}else if(h){const s=k==='stop',c=x.lines(sc,D)[s?0:1];D[s?'sp':'tp']=px1(c||h.p*(s?.98:1.02));D[k]='px'}else{cu[k[0]]=1;if(!isN(D[k]))D[k]='2.5'}re()});
 const put=(id,v)=>{const h=me();if(id.startsWith('uXv')){const q=at(+id.slice(3));q.v=Math.max(.1,Math.min(cu.add.x==='t'&&q.k==='pct'?29:20,Math.round(v*10)/10))}else if(id==='uCp')D.cap=Math.max(1e5,Math.min(1e9,Math.round(v)*1e4)),cu.c=1;else if(h)id==='uSp'?(D.stop='px',D.sp=px1(v)):(D.tgt='px',D.tp=px1(v));else{const z=String(Math.max(.1,Math.min(id==='uSp'?20:29,Math.round(v*10)/10)));id==='uSp'?(D.stop=z,cu.s=1):(D.tgt=z,cu.t=1)}re()};
 Q('.stp button',b=>b.onclick=()=>{const id=b.dataset.t,d=+b.dataset.d,v=+$(id).value.replace(/[^0-9.]/g,'')||0;if(id==='uCp')put(id,v+d*(v+d*.01<100?10:v+d*.01<1000?50:100));else if(id.startsWith('uXv'))put(id,v+d*.5);else if(me())put(id,v+d*tick(d<0?v-1:v));else put(id,Math.round((v+d*.5)*10)/10)});
 Q('.stp input',e=>{e.onfocus=()=>e.select();e.onchange=()=>{const v=+e.value.replace(/[^0-9.]/g,'');v>0?put(e.id,v):re()};e.onkeydown=k=>{if(k.key==='Enter')e.blur()}});
 for(const[id,k]of[['uMm','memo'],['uSn','sn'],['uTn','tn']]){const e=$(id);if(e)e.oninput=()=>{D[k]=e.value.replace(/\s+/g,' ').trim();const b=$('uOk');if(b){const c=key()!==B;b.disabled=!c;b.textContent=!c?'바꾼 게 없어요':sc<0?'이렇게 바꾸기':SP[sc].s+'만 바꾸기';$('uNo').textContent=c?'그만두기':'닫기'}}}
 $('uMs').onclick=pick;
 Q('[data-cn]',b=>b.onclick=()=>{cu.add=CD0.fresh(b.dataset.cn,b.dataset.cn==='s'?'ma':'trail');cu.at=undefined;re()});Q('[data-ce]',b=>b.onclick=()=>{cu.at=+b.dataset.ce;cu.add=JSON.parse(JSON.stringify(D.xs[cu.at]));re()});Q('[data-cx]',b=>b.onclick=()=>{D.xs=D.xs.filter((_,i)=>i!==+b.dataset.cx);cu.add=null;cu.at=undefined;re()});
 Q('[data-ck]',b=>b.onclick=()=>{const[j,k]=b.dataset.ck.split('|'),c=cu.add;if(+j)c.a[j-1]=part(k);else{cu.add=CD0.fresh(c.x,k);if(c.a){cu.add.a=c.a;cu.add.h=c.h}}re()});Q('[data-cv]',b=>b.onclick=()=>{const l=b.dataset.cv.split('|'),v=l.pop(),f=l.pop();at(+l[0]||0)[f]=v==='d'?v:+v;re()});
 if($('cAnd'))$('cAnd').onclick=()=>{const c=cu.add,u=CD0.parts(c).map(q=>q.k),k=['vol','rev','ma'].find(k=>!u.includes(k));(c.a=c.a||[]).push({...part(k),...(c.f&&CD0.K[k].d.f?{f:c.f}:{})});re();const e=[...document.querySelectorAll('.and')].pop();e&&e.scrollIntoView({block:'center'})};
 Q('[data-cr]',b=>b.onclick=()=>{cu.add.a.splice(b.dataset.cr-1,1);if(!cu.add.a.length)delete cu.add.a;re()});
 if($('cNo'))$('cNo').onclick=()=>{cu.add=null;cu.at=undefined;re()};if($('cOk'))$('cOk').onclick=addC;if($('uAl'))$('uAl').onchange=e=>{all=e.target.checked};if($('uRs'))$('uRs').onclick=()=>{const c=x;x=null;c.reset(sc);c.done()};if($('uNo'))$('uNo').onclick=()=>{const c=x;x=null;c.done(1)};
 const ok=$(f?'ok':'uOk');ok.onclick=()=>{if(cu.add)addC(1);const c=x,s=sc,d=norm(D);x=null;c.save(s,d,all);c.done()}}
// 열어 둔 동안에도 값은 움직인다
function tickU(){if(!x||sc<0||!$('dlg').open||!$('uTip'))return;const h=me();if(!h){load();return draw()}$('uHd').innerHTML=head(h);const t=tip();if($('uTip').innerHTML!==t)$('uTip').innerHTML=t}
$('dlg').addEventListener('close',()=>{if(!$('dlg').open)x=null});
return{show,tick:tickU}})();
