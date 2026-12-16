// Smooth, inertia-style scrolling (Lenis): the mouse wheel and trackpad glide and ease to a stop
// instead of jumping. The page still scrolls natively underneath, so sticky sections and every
// scroll-driven effect keep working. Touch screens keep their own native scrolling, and visitors
// who ask for reduced motion get ordinary scrolling.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reduceMotion.matches) {
  // In-page links (#quote-form and so on) stop below the fixed header, as scroll-padding-top does
  const headerOffset = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

  const lenis = new Lenis({
    lerp: 0.085, // lower = smoother and slower to settle
    wheelMultiplier: 1,
    anchors: { offset: -headerOffset() },
    autoRaf: true,
  });

  // Scripted jumps (the hero reel and journey tabs) use this so they glide the same way
  window.smoothScrollTo = (top) => lenis.scrollTo(top);

  reduceMotion.addEventListener('change', (event) => {
    if (event.matches) {
      lenis.destroy();
      delete window.smoothScrollTo;
    }
  });
}
