/* Monterey Bay AI | opening sequence: "the tide goes out". Once per visit, tap to skip, off for reduced motion. */
(function(){var d=document.documentElement,seen=true;
try{seen=!!sessionStorage.getItem('mbai-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
if(seen)return;d.classList.add('mb-intro');
var fail=setTimeout(function(){d.classList.remove('mb-intro','mb-intro-ready');},8000);
var W='<svg class="mbi-wave" viewBox="0 0 2400 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12'+new Array(21).join(' q30 -10 60 0 t60 0')+'" fill="none" stroke="#A9CFF7" stroke-width="3"/></svg>';
var H='<svg class="mbi-edge" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 V20 Q60 0 120 20 T240 20 T360 20 T480 20 T600 20 T720 20 T840 20 T960 20 T1080 20 T1200 20 T1320 20 T1440 20 V40 Z" fill="#0A1A2F"/></svg>'+
'<div class="mbi-c"><span>Est. July 2025</span><span>Monterey Bay · 831</span></div><div class="mbi-f">Ethical AI, taught by humans</div>'+
'<div class="mbi-s"><div class="mbi-l mbi-1"><span>Learn the tool.</span></div>'+
'<div class="mbi-l mbi-2"><span><span class="mbi-u">Then go outside.<svg viewBox="0 0 100 10" preserveAspectRatio="none"><path pathLength="1" d="M2 6 C 30 2, 60 9, 98 4"/></svg></span></span></div>'+
'<div class="mbi-l mbi-3"><img class="mbi-otter" alt="" src="/assets/otter-512.png" width="180" height="180"><span>Human again.</span><div class="mbi-logo">montereybay<b>.ai</b></div></div></div>'+
'<div class="mbi-sea">'+W+W.replace('mbi-wave','mbi-wave w2')+'</div>';
function go(){var el=document.createElement('div');el.className='mbi';el.setAttribute('aria-hidden','true');el.innerHTML=H;
 document.body.insertBefore(el,document.body.firstChild);d.classList.add('mb-intro-ready');clearTimeout(fail);
 try{sessionStorage.setItem('mbai-intro','1');}catch(e){}
 var t=setTimeout(function(){el.classList.add('out');},4700);
 el.addEventListener('click',function(){clearTimeout(t);el.classList.add('skip');});
 el.addEventListener('animationend',function(e){if(e.animationName==='mbi-ebb'){el.parentNode&&el.parentNode.removeChild(el);d.classList.remove('mb-intro','mb-intro-ready');}});}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);})();
