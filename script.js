// Global Interactions: Navigation Scroller & Handlers
const headerNav = document.getElementById('nav');
const syncScrollState = () => {
  if (headerNav) {
    headerNav.classList.toggle('scrolled', window.scrollY > 30);
  }
};
window.addEventListener('scroll', syncScrollState, { passive: true });
syncScrollState();

// Mobile Hamburger Navigation Drawer Control Mechanics
const toggleBtn = document.getElementById('hamburger');
const flyoutMenu = document.getElementById('mobileMenu');

function collapseDrawer() {
  if (flyoutMenu && toggleBtn) {
    flyoutMenu.classList.remove('open');
    toggleBtn.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }
}

if (toggleBtn && flyoutMenu) {
  toggleBtn.addEventListener('click', () => {
    const isNowActive = flyoutMenu.classList.toggle('open');
    toggleBtn.classList.toggle('active', isNowActive);
    toggleBtn.setAttribute('aria-expanded', String(isNowActive));
  });

  flyoutMenu.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', collapseDrawer);
  });
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') collapseDrawer();
});

// Structural Intersection Observers with an improved layout trigger
const lowMotionPref = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const visualRevealNodes = document.querySelectorAll('.reveal');

if (lowMotionPref) {
  visualRevealNodes.forEach(node => node.classList.add('visible'));
} else if (visualRevealNodes.length > 0) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Made the check more dynamic so it triggers reliably across different screen sizes
      if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.05, // Lowered threshold so it triggers earlier
    rootMargin: '0px 0px 100px 0px' // Increased bottom margin to pre-load elements before they hit the screen
  });

  visualRevealNodes.forEach(node => revealObserver.observe(node));
}