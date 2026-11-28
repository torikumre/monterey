/* Monterey Bay AI | scroll-draws sketches (forward only, always finishes), drops scrapbook pieces in. Not used by the home page. */
(function(){var d=document.documentElement;if(!d.classList.contains('js-draw'))return;window.__sbReady=1;
function go(){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{threshold:0.12,rootMargin:'0px 0px -5% 0px'});
document.querySelectorAll('.pop,.tape,.tornin').forEach(function(el){io.observe(el);});
var h=document.querySelector('.hwhead');if(h){var f=function(){if(window.scrollY>4){h.classList.add('is-in');removeEventListener('scroll',f);}};addEventListener('scroll',f,{passive:true});f();}
/* scroll-scrubbed draw: the further you scroll, the more of each line is drawn (and it undraws going back up) */
var els=[].slice.call(document.querySelectorAll('.draw,.hw:not(.hwhead)')),items=[],vh=0,queued=false;
function measure(){vh=window.innerHeight;var y=window.scrollY;items=els.map(function(el){var r=el.getBoundingClientRect();var t=r.top+y,old=items.filter(function(i){return i.el===el;})[0];return {el:el,top0:t,atf:t<vh,p:old?old.p:-1};});tick();}
function tick(){queued=false;var y=window.scrollY,atEnd=y+vh>=document.documentElement.scrollHeight-60;for(var k=0;k<items.length;k++){var it=items[k],p;
 if(it.p>=1)continue;
 if(it.atf){p=1;}else{p=(vh*1.0-(it.top0-y))/(vh*0.4);} /* on screen at load: fully drawn. Below: starts at the bottom edge, done at ~60% down */
 if(atEnd)p=1;p=p<0?0:p>1?1:p;p=Math.round(p*200)/200;
 if(p>it.p){it.p=p;it.el.style.setProperty('--p',p);}}}
addEventListener('scroll',function(){if(!queued){queued=true;requestAnimationFrame(tick);}},{passive:true});
addEventListener('resize',measure);addEventListener('load',measure);measure();}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);})();
