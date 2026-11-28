/* Monterey Bay AI | draws, writes and drops scrapbook pieces in as they scroll into view. */
(function(){var d=document.documentElement;if(!d.classList.contains('js-draw'))return;window.__sbReady=1;
function go(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{threshold:0.12,rootMargin:'0px 0px -5% 0px'});
document.querySelectorAll('.draw,.hw,.pop,.tape,.tornin').forEach(function(el){if(!el.classList.contains('hwhead'))io.observe(el);});
var h=document.querySelector('.hwhead');if(h){var f=function(){if(window.scrollY>4){h.classList.add('is-in');removeEventListener('scroll',f);}};addEventListener('scroll',f,{passive:true});f();}}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);})();
