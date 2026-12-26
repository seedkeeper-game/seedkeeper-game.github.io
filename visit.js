// 누적 방문자 수. 같은 브라우저는 처음 한 번만 센다. 게임 기록은 보내지 않고, 어느 주소에서 왔는지도 알리지 않는다
(()=>{const K='seed-visit-v1',U='https://abacus.jasoncameron.dev/',ID='sidkeeper-1eok/visitors',e=document.getElementById('vis');if(!e||!/\.github\.io$/.test(location.hostname))return;
let s={};try{s=JSON.parse(localStorage.getItem(K))||{}}catch{}
const show=n=>{if(!Number.isInteger(n)||n<1)return;e.textContent='';const b=document.createElement('b');b.textContent=n.toLocaleString('ko-KR')+'명';e.append('지금까지 ',b,'이 다녀갔어요');e.hidden=false},keep=()=>{try{localStorage.setItem(K,JSON.stringify(s));return localStorage.getItem(K)!==null}catch{return false}};
show(s.n);const c=new AbortController();setTimeout(()=>c.abort(),8000);
// 저장이 막힌 브라우저는 매번 새로 세지 않도록 보기만 한다
const first=!s.c&&keep();
fetch(U+(first?'hit/':'get/')+ID,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:c.signal}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!Number.isInteger(j.value))return;if(first)s.c=1;s.n=j.value;keep();show(s.n)}).catch(()=>{})})();
