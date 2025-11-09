
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn && menuBtn.addEventListener('click',()=>{
  const open = mobileMenu.style.display === 'block';
  mobileMenu.style.display = open ? 'none' : 'block';
});
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',(e)=>{
    const href = a.getAttribute('href');
    if(href && href.length>1){
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({behavior:'smooth'});
      if (mobileMenu) mobileMenu.style.display = 'none';
    }
  });
});
