/* --- helper selectors --- */
const $ = (s, ctx=document) => ctx.querySelector(s);
const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));

/* Language toggle */
const langBtn = $('#langBtn');
let currentLang = localStorage.getItem('weam_lang') || 'ar';
langBtn && langBtn.addEventListener('click', ()=>{
  currentLang = currentLang==='ar'?'en':'ar';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang==='ar'?'rtl':'ltr';
  langBtn.textContent = currentLang==='ar'?'🇸🇦 العربية':'🇬🇧 English';
});

/* Dark / Light Mode */
const toggleBtn = $('#toggleMode');
toggleBtn && toggleBtn.addEventListener('click', ()=>{
  document.body.classList.toggle('dark-mode');
});

/* Initialize particles */
if (window.particlesJS) {
  particlesJS("particles-js", {
    particles: {number: {value: 60, density: {enable: true, value_area: 800}}, color: {value: "#ffffff"}, shape: {type: "circle"}, opacity: {value: 0.45}, size: {value: 3}, line_linked: {enable: true, distance: 120, color: "#ffffff", opacity: 0.15, width: 1}, move: {enable: true, speed: 1.8}},
    interactivity: {detect_on: "canvas", events: {onhover: {enable: true, mode: "repulse"}, onclick: {enable: true, mode: "push"}}},
    retina_detect: true
  });
}

/* Typing effect */
(function typingEffect(){
  const el = document.querySelector('.typing');
  if(!el) return;
  const text = el.textContent.trim();
  el.textContent = '';
  let i=0;
  (function type(){ if(i<=text.length){ el.textContent = text.slice(0,i); i++; setTimeout(type,28); } })();
})();

/* Projects filter */
(function projectsFilter(){
  const buttons = $$('.filter-buttons button');
  const cards = $$('.project-card');
  buttons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      buttons.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(c=>{
        if(filter==='all' || c.dataset.category===filter) c.style.display='block';
        else c.style.display='none';
      });
    });
  });
})();
