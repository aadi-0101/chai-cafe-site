document.addEventListener('DOMContentLoaded',function(){
if(!('IntersectionObserver' in window)||document.body.classList.contains('elementor-editor-active'))return;
document.documentElement.classList.add('cc-js');
var o=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.cc-r').forEach(function(x){o.observe(x)});
document.querySelectorAll('.cc a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
});
document.addEventListener('DOMContentLoaded',function(){
var nav=document.querySelector('.cc-nav nav'),btn=document.querySelector('.cc-menu-btn');
if(!nav||!btn)return;
function set(open){nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.textContent=open?'✕':'☰'}
btn.addEventListener('click',function(){set(!nav.classList.contains('open'))});
nav.addEventListener('click',function(){set(false)});
});
