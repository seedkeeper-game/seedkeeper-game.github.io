// 차트 전체보기. 단타와 느긋이 함께 쓴다. 가로 버튼을 누르면 화면을 돌려 옆으로 넓게 본다
// c: title(), price(), tf, setTf(k), opt(V) 차트 그릴 값, tabs(el), info(), acts[[이름,클래스,하는 일]]
const Big=(()=>{let c=null,rot=false;const V={z:1,n:60,off:0,cross:-1,L:null},D=$('big'),I=$('bgi');
const size=()=>{const w=innerWidth,h=innerHeight,r=rot&&w<h;I.className=(r?'rot ':'')+(r||w>h?'wide':'');I.style.width=(r?h:w)+'px';I.style.height=(r?w:h)+'px';V.rot=r;$('bgc').style.touchAction=r?'none':'pan-y';$('bgr').textContent=rot?'세로':'가로';$('bgr').hidden=w>h};
function draw(full){if(!c||!D.open)return;const t=c.title(),p=c.price();if($('bgn').textContent!==t)$('bgn').textContent=t;if($('bgp').innerHTML!==p)$('bgp').innerHTML=p;const q=c.info?c.info():'';if($('bgq').innerHTML!==q)$('bgq').innerHTML=q;fitN(V,$('bgc').clientWidth);V.L=drawChart($('bgc'),{...c.opt(),n:V.n,off:V.off,cross:V.cross,big:1});if(full)c.tabs($('bgt'));if(c.lab)$('bga').querySelectorAll('small').forEach((e,k)=>{const x=c.lab(k);if(e.textContent!==x)e.textContent=x})}
function open(x){c=x;V.off=0;V.cross=-1;V.z=1;$('bgt').innerHTML=tabsHTML(c.tf());$('bga').innerHTML=(c.acts||[]).map((a,k)=>`<button data-a="${k}" class="${a[1]}">${a[0]}${c.lab?'<small></small>':''}</button>`).join('');$('bga').hidden=!(c.acts||[]).length;if(!D.open)D.showModal();size();draw(1);$('bgx').focus({preventScroll:true})}
const close0=()=>{if(D.open)D.close()};
$('bgx').onclick=close0;$('bgr').onclick=()=>{rot=!rot;size();V.cross=-1;draw(1)};$('bgo').onclick=()=>{zoomN(V,$('bgc').clientWidth,1.34);draw()};$('bgz').onclick=()=>{zoomN(V,$('bgc').clientWidth,.75);draw()};
$('bgt').onclick=e=>{const b=e.target.closest('[data-tf]');if(!b)return;c.setTf(isNaN(+b.dataset.tf)?b.dataset.tf:+b.dataset.tf);V.off=0;V.cross=-1;$('bgt').querySelectorAll('[data-tf]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
$('bga').onclick=e=>{const b=e.target.closest('[data-a]');if(b)c.acts[+b.dataset.a][2]()};chartTouch($('bgc'),V,()=>draw());
D.addEventListener('close',()=>{const x=c;c=null;x&&x.done&&x.done()});addEventListener('resize',()=>{if(D.open){size();draw(1)}});
return{open,draw,close:close0,get on(){return!!c&&D.open}}})();
