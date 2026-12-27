// 같은 사이트에 있는 '시드를 지켜라'와 저장이 섞이지 않게, 이 게임의 저장 이름 앞에는 dal: 을 붙인다
(()=>{try{const S=Storage.prototype,P='dal:';for(const k of['getItem','setItem','removeItem']){const f=S[k];S[k]=function(n,...a){return f.call(this,P+n,...a)}}}catch{}})();
