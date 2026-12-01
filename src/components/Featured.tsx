import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface FeaturedLogo {
  name: string;
  image?: string;
  background?: string;
  ornate?: boolean;
  wordmark?: boolean;
}

const logos: FeaturedLogo[] = [
  {
    name: 'Local Samosa',
    image: '/assets/img_165e084274b6262d4233494e5684086f7e00fecc.png',
    background: '/assets/img_03f4f165bf5347184e4e242a8c9e851b73778a45.png',
  },
  {
    name: 'Featured Publication',
    image: '/assets/img_0e4c92dffa326f3171f2662d65ecf43959252c6e.png',
    ornate: true,
  },
  {
    name: 'News7 Tamil',
    image: '/assets/img_eacc6a25334123322e3bd743c2ba59c85c07f209.png',
    background: '/assets/img_03f4f165bf5347184e4e242a8c9e851b73778a45.png',
  },
  {
    name: 'Media Feature',
    image: '/assets/img_08231d0404b7c4d5f1377db88734438ecd50bb90.png',
    background: '/assets/img_03f4f165bf5347184e4e242a8c9e851b73778a45.png',
  },
  {
    name: 'Vikatan',
    wordmark: true,
    background: '/assets/img_03f4f165bf5347184e4e242a8c9e851b73778a45.png',
  },
  {
    name: 'Partner Media',
    image: '/assets/icon_featured_logo_6.svg',
    background: '/assets/img_03f4f165bf5347184e4e242a8c9e851b73778a45.png',
  },
];

function Featured() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth > 960);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 960);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>('.featured-logo-card');
    const step = card ? card.getBoundingClientRect().width + 20 : 260;

    gsap.to(track, {
      x: isDesktop && page === 1 ? -step : 0,
      duration: 0.45,
      ease: 'power2.out',
    });
  }, [page, isDesktop]);

  return (
    <section className="featured-section" id="featured">
      <h2 className="section-title-orange" data-reveal>
        Featured In
      </h2>
      <div
        className="section-divider-line featured-divider"
        style={{ backgroundImage: "url('/assets/img_5a21724035a983f9c237a1afe0082fcda6e0ec6b.png')" }}
      ></div>
      <div className="featured-viewport">
        <div className="featured-track" id="featuredTrack" ref={trackRef}>
          {logos.map((logo) => (
            <div className="featured-logo-card" key={logo.name}>
              <div
                className={`featured-frame${logo.ornate ? ' featured-ornate' : ''}`}
                style={logo.background ? { backgroundImage: `url('${logo.background}')` } : undefined}
              >
                {logo.image && <img src={logo.image} alt={logo.name} />}
                {logo.wordmark && (
                  <span className="vikatan-wordmark">
                    விகடன்<span>VIKATAN</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-dots" id="featuredDots" role="tablist" aria-label="Featured logos pagination">
        {[0, 1].map((index) => (
          <button
            className={`c-dot${index === page ? ' active' : ''}`}
            type="button"
            key={index}
            data-page={index}
            aria-label={`Featured page ${index + 1}`}
            aria-selected={index === page}
            onClick={() => setPage(index)}
          ></button>
        ))}
      </div>
    </section>
  );
}

export default Featured;
