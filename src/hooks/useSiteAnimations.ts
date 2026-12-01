import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useSiteAnimations(): void {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const context = gsap.context(() => {
      const marquee = document.querySelector<HTMLElement>('.marquee-track');

      if (marquee && !reduceMotion) {
        gsap.to(marquee, {
          xPercent: -33.333,
          duration: 32,
          ease: 'none',
          repeat: -1,
        });
      }

      if (!reduceMotion) {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
          gsap.from(element, {
            y: 42,
            autoAlpha: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
          gsap.fromTo(
            element,
            { yPercent: -8, scale: 1.12 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: element.parentElement ?? element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });
      }
    });

    if (reduceMotion) {
      return () => context.revert();
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    const updateScrollTriggers = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', updateScrollTriggers);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const href = anchor?.getAttribute('href');

      if (!href || href === '#') return;

      const section = document.querySelector<HTMLElement>(href);

      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, { offset: -112 });
    };

    const refreshScrollTriggers = () => ScrollTrigger.refresh();

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('load', refreshScrollTriggers);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('load', refreshScrollTriggers);
      gsap.ticker.remove(tick);
      lenis.off('scroll', updateScrollTriggers);
      lenis.destroy();
      context.revert();
    };
  }, []);
}
