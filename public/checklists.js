(function(){
  var tabs=[].slice.call(document.querySelectorAll('.cl-tabs [role=tab]'));if(!tabs.length)return;
  var panels=[].slice.call(document.querySelectorAll('.cl-panel'));
  function load(id){try{return JSON.parse(localStorage.getItem('sp-cl:'+id)||'{}')}catch(e){return {}}}
  function store(id,o){try{localStorage.setItem('sp-cl:'+id,JSON.stringify(o))}catch(e){}}
  function show(id,focus){tabs.forEach(function(t){var on=t.dataset.t===id;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;if(on&&focus)t.focus()});panels.forEach(function(p){p.hidden=p.dataset.id!==id});
    if(history.replaceState)history.replaceState(null,'','#'+id)}
  panels.forEach(function(p){var id=p.dataset.id,s=load(id),lis=[].slice.call(p.querySelectorAll('li[data-k]')),bar=p.querySelector('.checkbar');
    function paint(li){var on=!!s[li.dataset.k];li.classList.toggle('done',on);li.setAttribute('aria-checked',on?'true':'false')}
    function upd(){var d=lis.filter(function(l){return s[l.dataset.k]}).length,pc=lis.length?Math.round(d/lis.length*100):0;
      bar.querySelector('.prog').textContent=d+' of '+lis.length+' items ready ('+pc+'%) · saved on this device';bar.querySelector('.pbar i').style.width=pc+'%';bar.querySelector('.pbar').setAttribute('aria-valuenow',pc);
      var tc=document.querySelector('.tcount[data-c="'+id+'"]');if(tc)tc.textContent=pc?' '+pc+'%':''}
    lis.forEach(function(li){paint(li);li.addEventListener('click',function(ev){if(ev&&ev.target&&ev.target.closest&&ev.target.closest('a'))return;if(s[li.dataset.k])delete s[li.dataset.k];else s[li.dataset.k]=1;store(id,s);paint(li);upd()});
      li.addEventListener('keydown',function(ev){if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();li.click()}})});
    bar.addEventListener('click',function(ev){var a=ev.target.getAttribute('data-a');if(a==='print')window.print();if(a==='reset'){s={};store(id,s);lis.forEach(paint);upd()}});
    upd()});
  tabs.forEach(function(t,i){t.addEventListener('click',function(){show(t.dataset.t)});
    t.addEventListener('keydown',function(ev){var k=ev.key,j=-1;if(k==='ArrowRight')j=(i+1)%tabs.length;if(k==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;if(j>=0){ev.preventDefault();show(tabs[j].dataset.t,true)}})});
  var h=location.hash.slice(1);if(h&&panels.some(function(p){return p.dataset.id===h}))show(h);
})();
