(function(){
  var s=[].slice.call(document.querySelectorAll('.s'));
  function go(d){var y=scrollY+innerHeight/2,i=s.findIndex(function(e){return e.offsetTop+e.offsetHeight>y});i=Math.max(0,Math.min(s.length-1,(i<0?s.length-1:i)+d));s[i].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey||/^(A|BUTTON|INPUT)$/.test(e.target.tagName)&&e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
    if(['ArrowRight','ArrowDown','PageDown',' '].indexOf(e.key)>-1){e.preventDefault();go(1)}else if(['ArrowLeft','ArrowUp','PageUp'].indexOf(e.key)>-1){e.preventDefault();go(-1)}});
})();
