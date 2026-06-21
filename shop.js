/**
 * Crochetta.pk — Isolated Shop Interface Operations
 */
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.category-tabs .btn-ghost');
  const blocks = document.querySelectorAll('.shop-collection-section');
  const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 84;

  // Click Target Scroll Handler
  tabs.forEach(tab => {
    tab.addEventListener('click', function(e) {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      const path = this.getAttribute('href');
      if (path && path.startsWith('#')) {
        const targetSection = document.querySelector(path);
        if (targetSection) {
          e.preventDefault();
          const targetCoords = targetSection.getBoundingClientRect().top + window.scrollY;
          
          window.scrollTo({
            top: targetCoords - navHeight,
            behavior: 'smooth'
          });
          
          history.pushState(null, null, path);
        }
      }
    });
  });

  // Active Category Spy Tracking
  const spyConfig = {
    root: null,
    rootMargin: `-${navHeight}px 0px -50% 0px`,
    threshold: 0
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        tabs.forEach(t => {
          if (t.getAttribute('href') === `#${activeId}`) {
            t.classList.add('active');
          } else {
            t.classList.remove('active');
          }
        });
      }
    });
  }, spyConfig);

  blocks.forEach(b => spyObserver.observe(b));
});