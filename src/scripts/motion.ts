/**
 * Motion for the whole site: scroll progress, reveals, parallax, tilt, magnetic buttons.
 * Everything is skipped when the visitor prefers reduced motion.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hover = window.matchMedia('(hover: hover)').matches;
const all = <T extends Element>(sel: string) => Array.from(document.querySelectorAll<T>(sel));

if (!reduce) {
  progress();
  hero();
  reveals();
  hobbies();
  contact();
  if (hover) magnetic();
}

/** A thin orange line at the top that fills as the page scrolls. */
function progress() {
  gsap.to('.scroll-progress', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
  });
}

/** Leaving the hero: the glows drift, the copy lifts away, the layers of the stack pull apart. */
function hero() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const scrollTrigger = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };

  gsap.to('.hero .glow--warm', { yPercent: -30, scrollTrigger });
  gsap.to('.hero .glow--cool', { yPercent: 40, scrollTrigger });
  gsap.to('.hero .glow--lilac', { yPercent: -20, scrollTrigger });
  gsap.to('.hero-copy', { y: -70, opacity: 0.15, ease: 'none', scrollTrigger });
  gsap.to('.hero-art', { y: -30, scale: 0.94, ease: 'none', scrollTrigger });

  // Bottom, middle, top layer: they separate as you scroll away.
  const layers = all<SVGGElement>('.art-stack > g');
  const spread = [70, 25, -35];
  layers.forEach((g, i) => {
    gsap.to(g, { y: (gsap.getProperty(g, 'y') as number) + spread[i], ease: 'none', scrollTrigger });
  });
}

/** Things that rise into place as they scroll into view. */
function reveals() {
  for (const el of all('.rule')) {
    gsap.from(el, {
      scaleX: 0,
      transformOrigin: '0 50%',
      duration: 1.2,
      ease: 'power3.inOut',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  }

  const text = '.section-title, .outside-sub, .work-hint, .block-title, .summary, .status, .ctas, .facts';
  for (const el of all(text)) {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  }

  const blocks = '.block .shot, .points section, .next-bar, .work-list li';
  ScrollTrigger.batch(blocks, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' }),
  });
  gsap.set(blocks, { y: 50, opacity: 0, scale: 0.97 });
}

/** The hobby tiles pop in one after another, lean toward the pointer, and each tab's list slides in. */
function hobbies() {
  const tiles = '.hobbies > li';
  ScrollTrigger.batch(tiles, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { y: 0, opacity: 1, scale: 1, rotate: 0, duration: 0.9, stagger: 0.09, ease: 'back.out(1.6)' }),
  });
  gsap.set(tiles, { y: 60, opacity: 0, scale: 0.85, rotate: (i) => (i % 2 ? 4 : -4) });

  if (hover) {
    for (const li of all<HTMLElement>(tiles)) {
      const rx = gsap.quickTo(li, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      const ry = gsap.quickTo(li, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      li.addEventListener('pointermove', (e) => {
        const r = li.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 12);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
      });
      li.addEventListener('pointerleave', () => {
        rx(0);
        ry(0);
      });
      gsap.set(li, { transformPerspective: 800 });
    }
  }

  // Switching tabs: the newly shown list slides in.
  for (const tab of all<HTMLElement>('[data-hobby-tabs] [role="tab"]')) {
    tab.addEventListener('click', () => {
      window.setTimeout(() => {
        const rows = all('[data-hobby-panel]:not([hidden]) :is(.track-row, .shows li, .screen, .deck)');
        gsap.from(rows, { y: 24, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' });
      }, 30);
    });
  }
}

/** The footer: the big word is cut into letters that rise, then the links follow. */
function contact() {
  const title = document.querySelector<HTMLElement>('.contact-title');
  if (!title) return;
  const word = title.textContent ?? '';
  title.setAttribute('aria-label', word);
  title.innerHTML = Array.from(word)
    .map((c) => `<span aria-hidden="true" style="display:inline-block">${c === ' ' ? '&nbsp;' : c}</span>`)
    .join('');

  const tl = gsap.timeline({ scrollTrigger: { trigger: '.contact', start: 'top 80%', once: true } });
  tl.from(title.children, { yPercent: 90, rotate: 10, opacity: 0, duration: 0.9, stagger: 0.05, ease: 'back.out(1.8)' })
    .from('.contact-links .btn', { y: 30, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' }, 0.35)
    .from('.contact-meta', { opacity: 0, y: 16, duration: 0.7, ease: 'power2.out' }, 0.6);
}

/** Buttons lean a little toward the pointer. */
function magnetic() {
  for (const btn of all<HTMLElement>('.btn')) {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
      btn.style.translate = `${x}px ${y}px`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.translate = '';
    });
  }
}
