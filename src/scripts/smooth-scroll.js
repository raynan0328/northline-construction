
import Lenis from 'lenis';

let lenis;

export function initSmoothScroll() {
  lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
}

export function scrollToSection(target) {
  if (!lenis || !target) return;

  lenis.scrollTo(target, {
    duration: 1.2,
    offset: 0,
  });
}
