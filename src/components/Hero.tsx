import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface HeroSlideData {
  title: string;
  subtitle: string;
  href: string;
  image: string;
}

const slides: HeroSlideData[] = [
  {
    title: 'Sweets that initiate togetherness',
    subtitle: 'Making occasions even more auspicious with our special sweets and desserts',
    href: '#celebration',
    image: '/assets/img_2c306bd036305444ff279c833dce011410d25d0b.png',
  },
  {
    title: 'Crafted with love & pure heritage',
    subtitle: 'Authentic Indian mithai and festive gift boxes prepared fresh every day',
    href: '#traditions',
    image: '/assets/img_cde1508923b92616746299b8b19500e5f91a8273.png',
  },
  {
    title: 'Luxury gifting for every occasion',
    subtitle: 'Pan-India delivery & bespoke corporate and wedding sweet hampers',
    href: '#gifting-banner',
    image: '/assets/img_73ecaf43c3e4442c8c12e8ca41ef0828e9978526.png',
  },
];

function Hero() {
  const [active, setActive] = useState(0);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;

      const content = slide.querySelector<HTMLElement>('.hero-content');

      if (index === active) {
        gsap.to(slide, { autoAlpha: 1, duration: 0.65, ease: 'power2.out' });
        if (content) {
          gsap.fromTo(
            content,
            { y: 36, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8, delay: 0.12, ease: 'power3.out' },
          );
        }
      } else {
        gsap.to(slide, { autoAlpha: 0, duration: 0.45, ease: 'power2.inOut' });
      }
    });
  }, [active]);

  return (
    <section className="hero-section" aria-label="Featured Highlights">
      <div className="hero-slides">
        {slides.map((slide, index) => (
          <article
            className={`hero-slide${index === active ? ' active' : ''}`}
            key={slide.title}
            ref={(element) => {
              slideRefs.current[index] = element;
            }}
            style={{ backgroundImage: `url('${slide.image}')` }}
          >
            <div className="hero-overlay"></div>
            <div className="hero-content">
              {index === 0 ? (
                <h1 className="hero-title">{slide.title}</h1>
              ) : (
                <h2 className="hero-title">{slide.title}</h2>
              )}
              <p className="hero-subtitle">{slide.subtitle}</p>
              <a href={slide.href} className="btn-gradient">
                Shop Now
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="hero-dots" role="tablist" aria-label="Hero Slide Controls">
        {slides.map((slide, index) => (
          <button
            className={`hero-dot${index === active ? ' active' : ''}`}
            type="button"
            key={slide.title}
            data-slide={index}
            aria-label={`Slide ${index + 1}`}
            aria-selected={index === active}
            onClick={() => setActive(index)}
          ></button>
        ))}
      </div>
    </section>
  );
}

export default Hero;
