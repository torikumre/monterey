/* Monterey Bay AI | sketches draw in as you scroll (forward only, always finish). Not used by the home page. */
(function(){var d=document.documentElement;if(!d.classList.contains('js-draw'))return;window.__sbReady=1;
var GEO='path,circle,ellipse,rect,line,polyline,polygon';
function go(){
/* Everything in the page hero (big sketch, margin note, title underline, circles) is drawn at load. Everything else (sketches, notes, underlines, circles, tape, stamps, polaroids, torn paper)
   starts blank and is drawn/placed by scroll position: forward only, always finishes. First-screen pieces draw over the first ~30% of a screen of scrolling;
   lower pieces start when they reach the bottom edge and finish around 60% down the screen. */
var targets=[].slice.call(document.querySelectorAll('.draw')).filter(function(t){return !(t.parentElement&&t.parentElement.closest('.draw'));});
var notes=[].slice.call(document.querySelectorAll('.hw'));
var pieces=[].slice.call(document.querySelectorAll('.pop,.tape,.tornin'));
var items=[],vh=0,queued=false,swim=document.querySelector('.prog .swim');
function inHead(e){return !!e.closest('.page-head')&&!e.closest('.tornin');}
function ownerSvg(t){return t.tagName.toLowerCase()==='svg'?t:t.ownerSVGElement;}
function prepare(t){var svg=ownerSvg(t);if(!svg)return null;var it={el:t,svg:svg,lines:[],clip:false,p:-1,hero:inHead(t)};
 if((svg.getAttribute('preserveAspectRatio')||'')==='none'){it.clip=true;return it;}
 [].slice.call(t.querySelectorAll(GEO)).concat(t.matches(GEO)?[t]:[]).forEach(function(g){
  g.removeAttribute('pathLength');if(g.hasAttribute('stroke-dasharray'))return;
  var L=0;try{L=g.getTotalLength();}catch(e){}if(L>0)it.lines.push({g:g,L:L});});
 return it;}
function penWidth(it){var vb=it.svg.viewBox&&it.svg.viewBox.baseVal,r=it.svg.getBoundingClientRect();
 if(vb&&vb.width&&r.width>0)it.svg.style.setProperty('--sw',(1.9*vb.width/r.width).toFixed(3));}
function paint(it,p){if(it.clip){it.svg.style.clipPath=p>=1?'none':'inset(-20% '+((1-p)*100).toFixed(1)+'% -20% -20%)';return;}
 for(var k=0;k<it.lines.length;k++){var l=it.lines[k];l.g.style.strokeDasharray=l.L+' '+(l.L+2);l.g.style.strokeDashoffset=(l.L*(1-p)).toFixed(2);l.g.style.strokeOpacity=p<0.02?'0':'';}}
function measure(){vh=window.innerHeight;
 if(!items.length){items=targets.map(prepare).filter(Boolean);notes.forEach(function(n){items.push({el:n,v:true,note:true,p:-1,hero:inHead(n)});});pieces.forEach(function(n){items.push({el:n,v:true,p:-1,hero:inHead(n)});});}
 items.forEach(function(it){if(it.svg)penWidth(it);});tick(true);d.classList.add('sb-on');}
function tick(force){queued=false;var y=window.scrollY,atEnd=y+vh>=document.documentElement.scrollHeight-60;
 for(var k=0;k<items.length;k++){var it=items[k],p;if(it.p>=1&&!force)continue;
  if(it.hero){p=1;}else{var r=it.el.getBoundingClientRect();if(!r.height&&!r.width)continue;
   var Y=r.top+y,S=Math.max(0,Y-vh),E=Math.max(Y-vh*0.6,S+vh*0.3);p=(y-S)/(E-S);}
  if(atEnd)p=1;p=p<0?0:p>1?1:p;p=Math.round(p*200)/200;if(p<it.p)p=it.p;
  if(p!==it.p||force){it.p=p;if(it.v){it.el.style.setProperty('--p',p);if(p>=1)it.el.classList.add('done');}else paint(it,p);}}
 if(swim){var m=document.documentElement.scrollHeight-vh;swim.style.left=(m>0?Math.min(1,y/m):1)*(window.innerWidth-swim.offsetWidth)+'px';}}
addEventListener('scroll',function(){if(!queued){queued=true;requestAnimationFrame(function(){tick(false);});}},{passive:true});
addEventListener('resize',function(){measure();});addEventListener('load',function(){measure();});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){measure();});measure();}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);})();
