/**
 * Lightweight GPU-composited scroll-reveal, stagger, mask-rise, and magnetic
 * pointer-pull choreography. Respects prefers-reduced-motion.
 */

export function initScrollReveals(root: HTMLElement): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));

  if (reducedMotion || typeof IntersectionObserver === 'undefined') {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return () => {};
  }

  root.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    const children = Array.from(group.children) as HTMLElement[];
    children.slice(0, 8).forEach((child, idx) => {
      child.style.setProperty('--stagger-idx', String(idx));
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { root: root.querySelector('.landing-root') || null, threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}

export function initMagneticControls(root: HTMLElement, maxOffsetPx = 4): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  if (reducedMotion || coarsePointer) return () => {};

  const cleanups: Array<() => void> = [];

  root.querySelectorAll<HTMLElement>('.btn-magnetic').forEach((el) => {
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const tx = Math.max(-maxOffsetPx, Math.min(maxOffsetPx, relX * maxOffsetPx * 2));
      const ty = Math.max(-maxOffsetPx, Math.min(maxOffsetPx, relY * maxOffsetPx * 2));
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    };

    const onLeave = () => {
      el.style.transform = '';
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
