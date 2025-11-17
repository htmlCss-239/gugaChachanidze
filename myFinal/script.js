// Dropdown toggle
const pagesBtn = document.getElementById('pagesBtn');
const dropdownMenu = document.getElementById('dropdownMenu');
if (pagesBtn) {
  pagesBtn.addEventListener('click', () => {
    dropdownMenu.classList.toggle('show');
  });

  window.addEventListener('click', e => {
    if (!pagesBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.remove('show');
    }
  });
}

// Burger menu toggle
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");
if (burger) {
  burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Dark mode toggle
const darkToggle = document.getElementById("darkToggle");
if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}