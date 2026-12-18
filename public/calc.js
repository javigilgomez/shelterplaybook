(function(){
    var $=function(i){return document.getElementById(i)};
    var fmt=function(n,d){return n.toLocaleString('en-US',{maximumFractionDigits:d||0})};
    function run(){
      var a=Math.max(0,+$('adults').value||0),k=Math.max(0,+$('kids').value||0),d=+$('days').value,s=Math.max(0,+$('small').value||0),l=Math.max(0,+$('large').value||0),c=$('climate').value;
      var hot=c==='hot'?2:1, cold=c==='cold'?1.15:1;
      var gal=((a*1+k*0.75)*hot + s*0.1 + l*0.5*(c==='hot'?1.5:1))*d;
      var L=gal*3.785;
      var kcal=(a*2000+k*1400)*cold*d;
      var lb=kcal/2000*1.25, kg=lb*0.4536;
      var petLb=(s*0.15+l*0.9)*d, petKg=petLb*0.4536;
      var cases=Math.ceil(gal/3.17), jugs=Math.ceil(gal/5);
      $('wGal').textContent=fmt(Math.ceil(gal));
      $('wL').textContent='= '+fmt(Math.ceil(L))+' liters';
      $('kcal').textContent=fmt(Math.round(kcal/1000)*1000);
      $('fW').textContent='≈ '+fmt(lb,0)+' lb / '+fmt(kg,0)+' kg of food';
      $('summary').textContent=(a+k)+' people'+((s+l)?' and '+(s+l)+' pet(s)':'')+' for '+d+' days'+(c!=='normal'?' in '+c+' weather':'')+'.';
      var items=[
        fmt(Math.ceil(gal))+' gal / '+fmt(Math.ceil(L))+' L of water: about '+cases+' cases of 24 × 16.9 oz (0.5 L) bottles, or '+jugs+' × 5 gal (19 L) jugs',
        'Water treatment backup: unscented household bleach (6–8.25%) or a certified gravity / squeeze filter',
        fmt(Math.round(kcal/1000)*1000)+' kcal of no-cook or easy-cook food (≈ '+fmt(lb)+' lb / '+fmt(kg)+' kg)',
        'Protein: canned fish, chicken, beans, peanut butter',
        'Carbs: crackers, oats, granola, rice cakes, ready-to-eat cereal',
        'Fruit & veg: canned fruit in juice, dried fruit, canned vegetables',
        'Manual can opener, paper plates, cups, cutlery, trash bags',
        'Camp stove + fuel for '+d+' days (outdoor use only) or foods that need no cooking'
      ];
      if(k) items.push('Kids: familiar snacks, shelf-stable milk or formula, comfort items');
      if(s+l) items.push('Pets: '+fmt(petLb,1)+' lb / '+fmt(petKg,1)+' kg of their usual food, bowls, leash, meds, vaccination records');
      if(c==='hot') items.push('Heat: electrolyte packets, battery fan, shade cloth');
      if(c==='cold') items.push('Cold: extra blankets or sleeping bags rated below expected room temperature, warm hats');
      items.push('Date everything; rotate water every 6 months (self-filled) and food as you use it');
      $('list').innerHTML='';
      items.forEach(function(t){var li=document.createElement('li');li.textContent=t;$('list').appendChild(li)});
    }
    try{var q=new URLSearchParams(location.search);['adults','kids','small','large'].forEach(function(k){var v=parseInt(q.get(k),10);if(!isNaN(v)&&v>=0&&v<=30)$(k).value=v});var dv=q.get('days');if(dv&&['3','7','14','30'].indexOf(dv)>-1)$('days').value=dv}catch(e){}
    document.querySelectorAll('#calc input,#calc select').forEach(function(e){e.addEventListener('input',run)});
    run();
  })();
