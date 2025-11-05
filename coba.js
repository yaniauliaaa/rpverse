// main.js - jam digital, dropdown, visitor counter, and small helpers
document.addEventListener('DOMContentLoaded', ()=>{

  // Dropdown menu toggle
  document.querySelectorAll('.dropdown').forEach(dd=>{
    const btn = dd.querySelector('.drop-btn');
    const menu = dd.querySelector('.menu');
    if(btn){
      btn.addEventListener('click', e=>{
        e.stopPropagation();
        menu.style.display = menu.style.display === 'block' ? '': 'block';
      });
    }
  });
  // close dropdown on click outside
  document.addEventListener('click', ()=> {
    document.querySelectorAll('.dropdown .menu').forEach(m=> m.style.display = '');
  });

  // Clock widget
  function updateClock(){
    const el = document.getElementById('clock');
    if(!el) return;
    const d = new Date();
    el.textContent = d.toLocaleTimeString();
  }
  setInterval(updateClock, 1000);
  updateClock();

  // Visitor counter (simple local storage per browser)
  const vcEl = document.getElementById('visitor-count');
  if(vcEl){
    let c = localStorage.getItem('rp_visitor_count') || 0;
    c = Number(c) + 1;
    localStorage.setItem('rp_visitor_count', c);
    vcEl.textContent = c;
  }

  // Simple gallery image click -> open modal (if exists)
  document.querySelectorAll('.card .thumb').forEach(img=>{
    img.addEventListener('click', ()=> {
      const src = img.getAttribute('src');
      showImageModal(src);
    });
  });

  // image modal (basic)
  function showImageModal(src){
    let modal = document.getElementById('img-modal');
    if(!modal){
      modal = document.createElement('div');
      modal.id = 'img-modal';
      modal.style = 'position:fixed;inset:0;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;z-index:9999';
      modal.innerHTML = `<img src="${src}" style="max-width:90%;max-height:90%;border-radius:10px;box-shadow:0 20px 50px rgba(0,0,0,0.8)"><button style="position:absolute;top:18px;right:18px;padding:8px 12px;border-radius:8px;background:#fff;color:#111;border:none;font-weight:700;cursor:pointer">Close</button>`;
      document.body.appendChild(modal);
      modal.querySelector('button').addEventListener('click', ()=> modal.remove());
      modal.addEventListener('click', (e)=> { if(e.target === modal) modal.remove() });
    }
  }

});
