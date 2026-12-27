/* ── 이전으로 ── 어느 화면이든 왼쪽 위 같은 자리. 이미 끝난 일은 되돌리지 않고, 고르던 화면으로만 돌아간다 */
const PB=k=>$('p').querySelector(`[data-a=${k}]`);
function halt(){if(typeof raf!=='undefined')cancelAnimationFrame(raf);Q=null;M=null;U.art=null;U.sort=null}
/* 연습이나 책 읽기를 그만두면 쓴 기운을 돌려준다 */
const refund=()=>{if(U.enb!=null&&U.enk===G.day+G.step)G.en=Math.max(G.en,U.enb);halt();T=null;U.more=false;U.free=false;step()};
function prev0(){const s=G.step,sc=U.scene;if(U.title||!G.day||!G.today)return null;
 if(PB('then')||PB('dream')||PB('mineok')||PB('kidans')||PB('lastans')||PB('grownans')||PB('judge')||PB('talea'))return null;
 if(R)return R.on?null:()=>{R=null;step()};
 if(sc==='unit')return PB('cand')||PB('pvw')?()=>unit(U.ui):villa;
 if(sc==='roof')return PB('sow')?roof:villa;
 if(sc==='villa'){if(PB('build')||(!PB('next')&&!PB('step')))return PB('villa')&&$('p').querySelector('.por')?null:villa;return PD?()=>PD.exit():s==='open'?title:()=>{U.vz=0;step()}}
 if(T){if(T.i>0)return()=>{T.i--;line()};return s[0]==='l'?refund:null}
 if(s==='walk'||s==='home')return PB('act')?villa:()=>{halt();backStreet()};
 if(s==='m1')return $('p').querySelector('nav')?villa:refund;
 if(s[0]==='l')return $('p').querySelector('nav')?villa:refund;
 if(/^c\d/.test(s))return PB('give')?fillv:document.querySelector('.beans')?villa:()=>{halt();setup()};
 if(s==='night')return $('p').querySelector('nav')?villa:()=>{set({scene:'room',time:'밤'});night()};
 return null}
/* 이야기 중이라도 첫 화면으로는 언제든 나갈 수 있다. 하던 자리는 그대로 남는다 */
function prev(){return prev0()||(PD&&G.day&&!U.title?()=>PD.exit():null)}
function goBack(){if(!$('sheet').hidden)return sback();const f=prev();if(!f)return false;FX.tap();say(/^c\d/.test(G.step)&&U.scene==='bar'?$('cap').innerHTML:'');f();return true}
A.goback=goBack;
/* 겹쳐 뜬 창: 앞 창으로 한 장씩 */
const STK=[];let skey='';
const keyOf=h=>h.includes('data-a="kidbook"')?'book':(h.match(/<h2[^>]*>\s*([^<]+)/)?.[1]||'').replace(/[\d,\s]/g,'');
sheet=function(h,keep){const s=$('sheet'),box=s.firstElementChild,k=keyOf(h);if(s.hidden){back=document.activeElement;STK.length=0}else if(!keep&&k!==skey)STK.push([skey,U.shh,box.scrollTop]);skey=k;U.shh=h;s.hidden=false;box.innerHTML=`<div class="shb"><button data-a="sback" aria-label="이전">${ARW}이전</button></div>${h}${btn('shut','','닫기')}`;box.scrollTop=0;box.querySelector('button')?.focus({preventScroll:true})};
function sback(){const p=STK.pop();if(!p){shut();return true}sheet(p[1],true);$('sheet').firstElementChild.scrollTop=p[2];return true}
A.sback=sback;
const ARW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* 단추 보이기 */
{const b=document.createElement('button');b.id='back';b.dataset.a='goback';b.setAttribute('aria-label','이전');b.innerHTML=ARW+'이전';b.hidden=true;$('app').append(b);
 const upd=()=>{const on=!!prev();b.hidden=!on;document.body.classList.toggle('hasb',on)};let q=0;const ask=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;upd()})};
 new MutationObserver(ask).observe($('p'),{childList:true,subtree:true});new MutationObserver(ask).observe($('art'),{childList:true});upd();
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('sheet').hidden)goBack()});
 /* 폰의 뒤로 가기: 게임 안에서 돌아갈 곳이 있으면 거기로 */
 if(!PD){const arm=()=>{try{if(!history.state?.dal)history.pushState({dal:1},'')}catch{}};document.addEventListener('click',()=>setTimeout(()=>{if(!U.title)arm()},0));
 addEventListener('popstate',()=>{if(!$('sheet').hidden||prev()){goBack();if(!U.title)arm()}})}}
