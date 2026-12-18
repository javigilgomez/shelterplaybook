(function(){
  var lis=[].slice.call(document.querySelectorAll('.pb-steps li'));if(!lis.length)return;
  var key='sp-pb:'+location.pathname,saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){}}
  var prog=document.getElementById('pb-prog'),bar=document.querySelector('#pb-bar .pbar');
  function upd(){var d=lis.filter(function(l){return saved[l.dataset.id]}).length,pc=Math.round(d/lis.length*100);prog.textContent=d+' of '+lis.length+' steps done ('+pc+'%) · saved on this device';bar.querySelector('i').style.width=pc+'%';bar.setAttribute('aria-valuenow',pc)}
  lis.forEach(function(li){li.setAttribute('role','checkbox');li.tabIndex=0;
    function paint(){var on=!!saved[li.dataset.id];li.classList.toggle('done',on);li.setAttribute('aria-checked',on?'true':'false')}paint();
    li.addEventListener('click',function(ev){if(ev.target.closest('a'))return;if(saved[li.dataset.id])delete saved[li.dataset.id];else saved[li.dataset.id]=1;save();paint();upd()});
    li.addEventListener('keydown',function(ev){if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();li.click()}});li._p=paint});
  document.getElementById('pb-reset').addEventListener('click',function(){saved={};save();lis.forEach(function(l){l._p()});upd()});
  upd();
})();
