// Smooth reveal on scroll + custom cursor interactions
document.addEventListener('DOMContentLoaded', ()=>{

  // Custom cursor
  const cursor = document.getElementById('cursor');
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let lastX = mouseX, lastY = mouseY;

  // move cursor instantly on mousemove, but ease for a trailing effect
  window.addEventListener('mousemove', (e)=>{
    mouseX = e.clientX;
    mouseY = e.clientY;

    // enlarge cursor over clickable elements
    const target = e.target;
    const isClickable = target.closest && (target.closest('a') || target.tagName === 'BUTTON' || target.classList.contains('btn'));
    if(isClickable){
      cursor.style.transform = 'translate(-50%,-50%) scale(1.9)';
      cursor.style.width = '38px';
      cursor.style.height = '38px';
      cursor.style.boxShadow = '0 0 40px 10px rgba(212,140,255,0.45), inset 0 0 12px rgba(255,255,255,0.7)';
    } else {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      cursor.style.width = '22px';
      cursor.style.height = '22px';
      cursor.style.boxShadow = '0 0 30px 6px rgba(212,140,255,0.35), inset 0 0 8px rgba(255,255,255,0.5)';
    }
  });

  // smooth follow using requestAnimationFrame
  function raf(){
    lastX += (mouseX - lastX) * 0.18;
    lastY += (mouseY - lastY) * 0.18;
    cursor.style.left = lastX + 'px';
    cursor.style.top = lastY + 'px';
    requestAnimationFrame(raf);
  }
  raf();

  // Reveal on scroll (IntersectionObserver)
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.reveal').forEach(el=> observer.observe(el));

  // Optional: subtle parallax on mouse move for hero
  const hero = document.querySelector('.hero');
  window.addEventListener('mousemove', (e)=>{
    if(!hero) return;
    const cx = (e.clientX - window.innerWidth/2) / (window.innerWidth/2);
    const cy = (e.clientY - window.innerHeight/2) / (window.innerHeight/2);
    hero.style.transform = `translate3d(${cx * 8}px, ${cy * 6}px, 0)`;
  });

  // Make sure keyboard/touch still have a visible focus state for accessibility
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Tab'){
      document.body.classList.add('show-focus-outlines');
    }
  });
});
