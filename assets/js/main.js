// Initialize AOS for scroll animations
AOS.init({
  duration:700,
  easing:'ease-out-cubic',
  once:true
});

// Small GSAP entrance animation for hero
window.addEventListener('load', function(){
  try{
    gsap.from('.hero h1', {y:30, opacity:0, duration:0.8, ease:'power3.out'});
    gsap.from('.hero p', {y:20, opacity:0, duration:0.9, delay:0.12});
    gsap.from('.cta', {scale:0.98, opacity:0, duration:0.7, delay:0.24});
  }catch(e){console.warn('GSAP not available', e)}
});

// Optional: smooth scrolling for anchor links
document.addEventListener('click', function(e){
  var t = e.target.closest('a');
  if(!t) return;
  var href = t.getAttribute('href');
  if(href && href.startsWith('#')){
    e.preventDefault();
    var el = document.querySelector(href);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
  }
});