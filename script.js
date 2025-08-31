document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const sidebar = document.getElementById('sidebar');
  toggleBtn.addEventListener('click', () => sidebar.classList.toggle('visible'));

  const links = document.querySelectorAll('.scrollto');
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.scrollto').forEach(el => el.classList.remove('active'));
      link.classList.add('active');

      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 20,
          behavior: 'smooth'
        });
      }
      sidebar.classList.remove('visible');
    });
  });

  // Simple typing effect
  const typedEl = document.getElementById('typed');
  const words = ['OS Developer', 'Kernel Enthusiast', 'Systems Hacker'];
  let w = 0, c = 0, deleting = false;
  function type() {
    const word = words[w];
    typedEl.textContent = word.substring(0, c) + (deleting ? '' : '');
    if (!deleting && c < word.length) {
      c++;
      setTimeout(type, 120);
    } else if (deleting && c > 0) {
      c--;
      setTimeout(type, 60);
    } else {
      deleting = !deleting;
      if (!deleting) w = (w + 1) % words.length;
      setTimeout(type, 800);
    }
  }
  type();
});