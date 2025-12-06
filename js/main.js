document.addEventListener('DOMContentLoaded', function() {
  // Navigation toggle for mobile
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('nav‑open');
  });

  // Filtering guides by category (on guides.html)
  const categorySelect = document.getElementById('category‑select');
  const guideList      = document.querySelectorAll('.guide‑list .card');

  if (categorySelect) {
    categorySelect.addEventListener('change', (e) => {
      const selected = e.target.value;
      guideList.forEach(card => {
        if (selected === 'all' || card.getAttribute('data‑category') === selected) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // Contact form submission (dummy)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your submission. Our agricultural expert will contact you soon!');
      contactForm.reset();
    });
  }
});
