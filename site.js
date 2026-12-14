(function(){
var root=document.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,dot=document.getElementById('dot');
var tx=innerWidth*.72,ty=innerHeight*.18,gx=tx,gy=ty,cx=tx,cy=ty;
addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;cx=tx;cy=ty;root.style.setProperty('--cx',cx+'px');root.style.setProperty('--cy',cy+'px');
 if(fine){dot.style.opacity=1;dot.style.transform='translate('+tx+'px,'+ty+'px)'}});
(function loop(){gx+=(tx-gx)*.06;gy+=(ty-gy)*.06;root.style.setProperty('--mx',gx+'px');root.style.setProperty('--my',gy+'px');requestAnimationFrame(loop)})();
if(fine){document.body.classList.add('cur');
 document.querySelectorAll('a,button,[data-m]').forEach(function(el){el.addEventListener('mouseenter',function(){dot.classList.add('big')});el.addEventListener('mouseleave',function(){dot.classList.remove('big')})});
 document.querySelectorAll('.btn.r').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.25+'px,'+(e.clientY-r.top-r.height/2)*.35+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})})}
document.querySelectorAll('.tile').forEach(function(t){
 t.addEventListener('mouseenter',function(){dot.style.setProperty('--dc',getComputedStyle(t).getPropertyValue('--c'))});
 t.addEventListener('mouseleave',function(){dot.style.removeProperty('--dc')})});
var tip=document.getElementById('tip');
function pos(x,y){tip.style.left=Math.min(Math.max(x,135),innerWidth-135)+'px';tip.style.top=y+'px';tip.classList.toggle('below',y<110)}
function show(el,x,y){tip.innerHTML='<em>'+el.dataset.p+'</em>'+el.dataset.m;pos(x,y);tip.classList.add('on')}
document.querySelectorAll('[data-m]').forEach(function(el){
 if(!el.hasAttribute('href'))el.setAttribute('tabindex','0');
 el.addEventListener('mouseenter',function(e){show(el,e.clientX,e.clientY)});
 el.addEventListener('mousemove',function(e){pos(e.clientX,e.clientY)});
 el.addEventListener('mouseleave',function(){tip.classList.remove('on')});
 el.addEventListener('focus',function(){var b=el.getBoundingClientRect();show(el,b.left+b.width/2,b.top)});
 el.addEventListener('blur',function(){tip.classList.remove('on')});
 el.addEventListener('click',function(){if(!fine){var b=el.getBoundingClientRect();show(el,b.left+b.width/2,b.top);setTimeout(function(){tip.classList.remove('on')},2600)}})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*.08+'s';io.observe(el)});
})();
