/* QuickGames analytics: cookieless GoatCounter (no personal data, no cookies).
   Set GC_CODE to your GoatCounter site code (the "xyz" in xyz.goatcounter.com).
   Until then, nothing is sent anywhere. */
(function(){
  var GC_CODE = '';               // e.g. 'nikhil-games'
  var queue = [];
  function send(path, title){
    var gc = window.goatcounter;
    if (gc && gc.count) gc.count({path: path, title: title || path, event: true});
    else queue.push([path, title]);
  }
  // Public helper: QG.track('sum-swap/solved', 'Easy')
  window.QG = { track: function(name, detail){ send(name + (detail != null ? '/' + detail : ''), name); } };
  if (!GC_CODE) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GC_CODE + '.goatcounter.com/count');
  s.onload = function(){ var q = queue; queue = []; q.forEach(function(e){ send(e[0], e[1]); }); };
  document.head.appendChild(s);
})();
