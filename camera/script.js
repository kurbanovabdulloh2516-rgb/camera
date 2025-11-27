// Слайдер
(function(){
  const slides = document.querySelector('.slides');
  if(!slides) return;

  const slide = document.querySelectorAll('.slide');
  let i = 0;

  function show(n){
    if(n < 0) n = slide.length - 1;
    if(n >= slide.length) n = 0;
    i = n;
    slides.style.transform = `translateX(-${i * 100}%)`;
  }

  document.querySelector('.prev').onclick = () => show(i-1);
  document.querySelector('.next').onclick = () => show(i+1);

  setInterval(()=>show(i+1), 6000);
})();

// Мобильное меню
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if(btn){
  btn.onclick = ()=>{
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  };
}
