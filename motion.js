// Animate a card once when its food photo enters the viewport.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
      entry.target.style.setProperty('--delay', Math.min(index, 3) * 45 + 'ms');
      entry.target.classList.add('enter');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.cards article').forEach(card => observer.observe(card));
}
