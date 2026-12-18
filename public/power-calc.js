(function () {
  var $ = function (i) { return document.getElementById(i); };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var form = $('pcalc'); if (!form) return;
  var EFF = 0.85;
  var TIERS = {
    compact: { t: '300 Wh compact power station' },
    family: { t: '1,000 Wh family power station' },
    xl: { t: '2,000 Wh+ power station or dual-fuel generator' }
  };
  function num(el, d) { var v = parseFloat(el.value); return isFinite(v) && v >= 0 ? v : d; }
  function run() {
    var rows = form.querySelectorAll('.pc-load'), runW = 0, maxExtra = 0, dayWh = 0, n = 0;
    rows.forEach(function (r) {
      var on = r.querySelector('.ld-on').checked;
      r.classList.toggle('off', !on);
      if (!on) return;
      var w = num(r.querySelector('.ld-w'), 0), h = Math.min(24, num(r.querySelector('.ld-h'), 0));
      var base = parseFloat(r.getAttribute('data-s')) || w;
      var origW = parseFloat(r.querySelector('.ld-w').defaultValue) || w;
      var surge = origW > 0 ? base * (w / origW) : w;
      if (surge < w) surge = w;
      runW += w; dayWh += w * h; n++;
      if (surge - w > maxExtra) maxExtra = surge - w;
    });
    var hrs = parseFloat((form.querySelector('input[name="outage"]:checked') || { value: 24 }).value);
    var tot = dayWh * (hrs / 24) / EFF, peak = runW + maxExtra;
    $('o-run').textContent = fmt(runW) + ' W';
    $('o-peak').textContent = fmt(peak) + ' W';
    $('o-day').textContent = fmt(dayWh) + ' Wh';
    $('o-tot').textContent = fmt(tot) + ' Wh';
    var tier = 'family', why;
    if (n === 0) { tier = 'compact'; why = 'Tick at least one device to see a recommendation.'; }
    else if (tot <= 300 && peak <= 300) { tier = 'compact'; why = 'Your ' + fmt(tot) + ' Wh and ' + fmt(peak) + ' W peak fit a compact unit with a margin.'; }
    else if (tot <= 1000 && peak <= 1500) { tier = 'family'; why = 'Your ' + fmt(tot) + ' Wh and ' + fmt(peak) + ' W peak fit a ~1,000 Wh station (about 1,070 Wh, 1,500 W class).'; }
    else { tier = 'xl'; why = tot > 1000 ? 'You need ' + fmt(tot) + ' Wh: more than a 1,000 Wh unit holds. A 2,000 Wh+ expandable station with solar, or a generator, is the safer fit.' : 'Your ' + fmt(peak) + ' W peak is above what a 1,000 Wh class station can surge. Choose a larger station or a generator.'; if (peak > 1500 || runW > 1500) why += ' With loads this large, a dual-fuel generator is the usual tool.'; }
    var el = $('o-tier'); el.setAttribute('data-tier', tier);
    $('o-tier-t').textContent = TIERS[tier].t; $('o-tier-w').textContent = why;
    document.querySelectorAll('.pc-cards').forEach(function (c) { c.hidden = c.getAttribute('data-tier') !== tier; });
    var g = $('o-gen'); if (g) g.hidden = tier !== 'xl';
  }
  form.addEventListener('input', run); form.addEventListener('change', run);
  run();
})();
