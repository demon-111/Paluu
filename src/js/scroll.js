const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initChapterTracker(indicatorEl) {
  const sections = [...document.querySelectorAll('[data-chapter]')];
  const progress = document.getElementById('reading-progress-fill');
  if (!sections.length) return;

  let queued = false;
  const update = () => {
    queued = false;
    const center = window.innerHeight * 0.48;
    let active = sections[0];
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= center && rect.bottom > center) {
        active = section;
        break;
      }
      if (rect.top <= center) active = section;
    }
    const chapter = active.dataset.chapter;
    if (indicatorEl && indicatorEl.textContent.trim() !== chapter) indicatorEl.textContent = chapter;
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
    }
  };
  const schedule = () => {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  schedule();
}

export function initScrollReveals() {
  const targets = [...document.querySelectorAll('.reveal:not(.is-visible)')];
  if (!targets.length || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver((entries, obs) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
  targets.forEach((el) => observer.observe(el));
}
