(function(){
  var KEY='sp-family-plan-v1', f=document.querySelector('.plan-form'); if(!f) return;
  var fields=[].slice.call(f.querySelectorAll('[data-k]')), st=document.getElementById('p-status'), data={};
  var DEF={household:'Our household'};
  try{data=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){data={}}
  function render(){
    document.querySelectorAll('[data-out]').forEach(function(el){var k=el.getAttribute('data-out'),v=(data[k]||'').trim();el.textContent=v||DEF[k]||(el.tagName==='B'?'':'–')});
  }
  fields.forEach(function(el){var k=el.getAttribute('data-k'); if(data[k]) el.value=data[k];
    el.addEventListener('input',function(){data[k]=el.value; try{localStorage.setItem(KEY,JSON.stringify(data)); st.textContent='Saved on this device only ✓'}catch(e){st.textContent='Could not save (private mode?)'} render()});
  });
  document.getElementById('p-print').addEventListener('click',function(){window.print()});
  document.getElementById('p-reset').addEventListener('click',function(){ if(!confirm('Clear your plan from this device?')) return; data={}; try{localStorage.removeItem(KEY)}catch(e){} fields.forEach(function(el){el.value=''}); st.textContent='Cleared'; render()});
  render();
})();
