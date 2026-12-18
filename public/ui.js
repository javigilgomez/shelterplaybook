(function(){
  function load(src){var s=document.createElement('script');s.src=src;s.defer=true;document.body.appendChild(s)}
  if(document.querySelector('.pb-steps'))load('/playbook.js');
  if(document.querySelector('.cl-tabs'))load('/checklists.js');
  var b=document.querySelector('.burger'), nav=document.getElementById('main-nav');
  if(b&&nav){
    b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu')});
    nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('open');b.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){nav.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  }
  // TOC with active highlight
  var toc=document.getElementById('toc');
  if(toc){
    var hs=[].slice.call(document.querySelectorAll('.prose h2[id]')), ol=toc.querySelector('ol');
    if(!hs.length){toc.parentNode.style.display='none'}
    else{
      hs.forEach(function(h){var li=document.createElement('li'),a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;li.appendChild(a);ol.appendChild(li)});
      var wide=window.matchMedia('(min-width:901px)').matches; if(wide) toc.setAttribute('open','');
      if(wide) toc.querySelector('summary').addEventListener('click',function(e){e.preventDefault()});
      var links=[].slice.call(ol.querySelectorAll('a'));
      function act(){var cur=0,y=window.scrollY+120;hs.forEach(function(h,i){if(h.getBoundingClientRect().top+window.scrollY<=y)cur=i});links.forEach(function(a,i){a.classList.toggle('act',i===cur)})}
      window.addEventListener('scroll',act,{passive:true});act();
    }
  }
  // category filters
  var fb=document.querySelectorAll('.filters button');
  if(fb.length){
    fb.forEach(function(btn){btn.addEventListener('click',function(){
      var c=btn.getAttribute('data-cat');
      fb.forEach(function(x){x.setAttribute('aria-pressed',x===btn?'true':'false')});
      document.querySelectorAll('.gcards .gcard').forEach(function(g){g.classList.toggle('hidden',c!=='all'&&g.getAttribute('data-cat')!==c)});document.querySelectorAll('.gsec').forEach(function(s){s.classList.toggle('hidden',c!=='all'&&s.getAttribute('data-cat')!==c)});
    })});
  }
  // homepage mini calculator
  var tp=document.getElementById('tz-people');
  if(tp){
    var td=document.getElementById('tz-days'),go=document.getElementById('tz-go');
    function tz(){var p=+tp.value,d=+td.value;
      document.getElementById('tz-gal').textContent=Math.ceil(p*d).toLocaleString('en-US');
      document.getElementById('tz-l').textContent='≈ '+Math.ceil(p*d*3.785).toLocaleString('en-US')+' liters';
      document.getElementById('tz-kcal').textContent=(p*d*2).toLocaleString('en-US')+'k';
      go.href='/calculator/?adults='+p+'&days='+d}
    tp.addEventListener('input',tz);td.addEventListener('input',tz);tz();
  }
})();
