(function(){
  var lists=document.querySelectorAll('.prose ul.check');
  if(!lists.length) return;
  var key='sp-check:'+location.pathname, saved={};
  try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){}}
  var n=0, all=[];
  lists.forEach(function(ul){
    ul.classList.add('interactive');
    ul.querySelectorAll('li').forEach(function(li){
      var id='i'+(n++); all.push(li);
      li.setAttribute('role','checkbox'); li.tabIndex=0;
      function paint(){var on=!!saved[id];li.classList.toggle('done',on);li.setAttribute('aria-checked',on?'true':'false')}
      paint();
      li.addEventListener('click',function(ev){if(ev.target.closest('a'))return;saved[id]=!saved[id];if(!saved[id])delete saved[id];save();paint();upd()});
      li.addEventListener('keydown',function(ev){if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();li.click()}});
    });
  });
  var bar=document.createElement('div'); bar.className='checkbar no-print';
  bar.innerHTML='<span class="prog"></span><div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div> <button type="button" class="btn sm" data-a="print">Print checklist</button> <button type="button" class="btn sm ghost2" data-a="reset">Reset</button>';
  var first=lists[0]; first.parentNode.insertBefore(bar,first);
  function upd(){var d=Object.keys(saved).length;var pc=all.length?Math.round(d/all.length*100):0;bar.querySelector('.prog').textContent=d+' of '+all.length+' items checked ('+pc+'%) · saved on this device';bar.querySelector('.pbar i').style.width=pc+'%';bar.querySelector('.pbar').setAttribute('aria-valuenow',pc)}
  bar.addEventListener('click',function(ev){var a=ev.target.getAttribute('data-a');if(a==='print')window.print();if(a==='reset'){saved={};save();all.forEach(function(li){li.classList.remove('done');li.setAttribute('aria-checked','false')});upd()}});
  upd();
})();
