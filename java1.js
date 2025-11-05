function reveal() {
  const reveals = document.querySelectorAll(".reveal");

  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", reveal);
reveal(); // panggil sekali di awal
// ========== Dropdown Menu ==========
document.addEventListener("DOMContentLoaded", () => {
  const dropBtn = document.querySelector(".drop-btn");
  const menu = document.querySelector(".dropdown .menu");

  // Klik tombol dropdown
  dropBtn.addEventListener("click", () => {
    menu.classList.toggle("show");
  });

  // Klik di luar dropdown untuk menutup
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) {
      menu.classList.remove("show");
    }
  });
});

// ========== Smooth Scroll ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    const targetId = this.getAttribute("href");
    if (targetId.startsWith("#")) {
      e.preventDefault();
      document.querySelector(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});
//regist---//
    const roleSelect = document.getElementById('role');
    const fandomSection = document.getElementById('fandom-section');

    roleSelect.addEventListener('change', function() {
      if (this.value === 'fans') {
        fandomSection.style.display = 'block';
      } else {
        fandomSection.style.display = 'none';
      }
    });