function scrollToSection(){
  document.getElementById('historia').scrollIntoView({
    behavior:'smooth'
  });
}

// animação scroll
const faders = document.querySelectorAll('.fade');

window.addEventListener('scroll', ()=>{
  faders.forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight - 80){
      el.classList.add('show');
    }
  });
});

// cursor
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', e=>{
  if(cursor){
    cursor.style.top = e.clientY+'px';
    cursor.style.left = e.clientX+'px';
  }
});