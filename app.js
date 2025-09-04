// Header behavior
const header = document.querySelector('.site-header');
const nav = document.querySelector('.main-nav');
const toggle = document.querySelector('.nav-toggle');
const toTop = document.querySelector('.to-top');
const year = document.getElementById('year');
year.textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
  toTop.classList.toggle('show', window.scrollY > 400);
});

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

// Close mobile menu on link click
document.querySelectorAll('.nav-list a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('open'));
});

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('revealed'); io.unobserve(e.target); }
  })
},{threshold:.15});
document.querySelectorAll('[data-animate]').forEach(el=>io.observe(el));

// Gallery filter
const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.masonry-item');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b=>b.classList.remove('is-active'));
  btn.classList.add('is-active');
  const f = btn.dataset.filter;
  items.forEach(it => {
    const ok = f === 'all' || it.dataset.category === f;
    it.style.display = ok ? '' : 'none';
  });
}));

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

items.forEach(it => it.addEventListener('click', ()=>{
  lightboxImg.src = it.querySelector('img').src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
}));
lightboxClose.addEventListener('click', ()=>{
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
});
lightbox.addEventListener('click', (e)=>{
  if(e.target === lightbox) lightboxClose.click();
});
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && lightbox.classList.contains('open')) lightboxClose.click();
});

// Testimonials slider
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let index = 0;
function go(i){
  index = (i + slides.length) % slides.length;
  document.querySelector('.slides').style.transform = `translateX(-${index*100}%)`;
  slides.forEach((s,si)=>s.classList.toggle('is-active', si===index));
  dots.forEach((d,di)=>d.classList.toggle('is-active', di===index));
}
dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
setInterval(()=>go(index+1), 5000);

// Smooth anchor scroll (improves Safari)
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el){
      e.preventDefault();
      window.scrollTo({top: el.offsetTop - 70, behavior:'smooth'});
    }
  });
});
