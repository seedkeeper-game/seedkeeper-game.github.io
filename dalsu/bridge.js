/* 첫 화면(시드를 지켜라)과 잇는 다리. 달수의 하루는 첫 화면 안의 창에서 돈다. 돈은 내 계좌 한 곳에만 있다 */
const PD=(()=>{try{return parent!==window&&parent.Dalsu||null}catch{return null}})();
/* 계좌의 현금과 사는 집을 가져온다 */
function bankIn(){if(!PD)return;if(!G.mv1){const x=Math.max(0,(G.bank||0)+(G.seed||0)-320e4);G.mv1=1;if(x&&G.day)PD.add(x)}const i=PD.info();G.bank=U.b0=i.cash;G.net=i.net;G.house=['gosi','gosi','one','l20','b20','b30','pen'][i.tier]||'l20';G.loan=G.dep=G.seed=0}
/* 여기서 벌고 쓴 만큼 계좌에 옮긴다 */
function bankOut(){if(!PD||U.b0==null)return;const d=Math.round(G.bank-U.b0);if(d){U.b0=G.bank;PD.add(d);bankIn()}PD.note({r:rank().n,p:G.today?payIn():'',w:netpay()+share(),d:G.day,t:G.day?`${SEASON[sea()]} ${dos()}일`:''})}
if(PD){try{window.claude??=parent.claude}catch{}
 realty=()=>PD.house();phone=()=>PD.exit();title=()=>{U.title=true;PD.exit()}}
/* 창을 열 때마다 */
function lifeShow(ring){bankIn();if(U.title){U.title=false;if(G.day)step2();else newDay()}else{hud();side()}if(ring)greet()}
