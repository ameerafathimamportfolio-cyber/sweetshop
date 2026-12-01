import { useCallback, useState } from 'react';
import { ALL_PRODUCTS, CELEBRATION_PRODUCTS, TRADITIONS_PRODUCTS } from '../shared/products';
import { useSiteAnimations } from './hooks/useSiteAnimations';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Categories from './components/Categories';
import ProductCarousel from './components/ProductCarousel';
import { DiwaliBanner, GiftingBanner, SpecialsGrid } from './components/Banners';
import Featured from './components/Featured';
import Enquiry from './components/Enquiry';
import Footer from './components/Footer';
import Modals from './components/Modals';

const announcement =
  'India wide Shipping (Thanjavur -1 day | Same-Day via Swiggy, Zomato | Tamil Nadu - 3 to 4 days | 6 to 7 days Rest of India)';

function App() {
  useSiteAnimations();

  const [authOpen, setAuthOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const openAuth = useCallback(() => setAuthOpen(true), []);
  const closeAuth = useCallback(() => setAuthOpen(false), []);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  return (
    <>
      <div className="marquee-bar" role="region" aria-label="Shipping Announcement">
        <div className="marquee-track">
          <span>{announcement}</span>
          <span aria-hidden="true">{announcement}</span>
          <span aria-hidden="true">{announcement}</span>
        </div>
      </div>

      <Header onOpenAuth={openAuth} onOpenSearch={openSearch} />

      <main>
        <Hero />
        <Experience />
        <Categories />

        <section className="products-section" id="celebration">
          <div
            className="section-divider-line"
            style={{ backgroundImage: "url('/assets/img_5a21724035a983f9c237a1afe0082fcda6e0ec6b.png')" }}
          ></div>
          <ProductCarousel
            trackId="celebrationTrack"
            prevId="celebrationPrev"
            nextId="celebrationNext"
            dotsId="celebrationDots"
            items={CELEBRATION_PRODUCTS}
            variant="celebration"
            headerContent={
              <>
                <h2 className="section-title-orange" data-reveal>
                  Completing Your Celebration
                </h2>
                <p className="section-subtitle-dark" data-reveal>
                  Our brand is offering a wide variety of Indian sweets bringing a dash of delight and making each event
                  and celebration grand!
                </p>
                <p className="section-subtitle-orange" data-reveal>
                  Get your hands on our celebratory packages and sweet boxes, served to you with a gist of luxury.
                </p>
              </>
            }
          />
        </section>

        <GiftingBanner />

        <section className="products-section traditions-section" id="traditions">
          <div className="traditions-badge-wrap">
            <div
              className="section-divider-line"
              style={{ backgroundImage: "url('/assets/img_5a21724035a983f9c237a1afe0082fcda6e0ec6b.png')" }}
            ></div>
            <img
              src="/assets/img_879ce9efa6adc147267b393ee65f66597051c420.png"
              alt=""
              className="traditions-badge"
              width="100"
              height="100"
            />
          </div>
          <div className="section-header-copy traditions-copy" data-reveal>
            <h2 className="section-title-orange">Traditions Rejoiced With Delight</h2>
            <p className="section-subtitle-dark">
              Known For Our Dry Gulab Jamun, Chandra Kala &amp; Surya Kala All Around The Nation, Our Menu Is
              Exclusively Made For Traditional Sweet Lovers.
            </p>
          </div>
          <ProductCarousel
            trackId="traditionsTrack"
            prevId="traditionsPrev"
            nextId="traditionsNext"
            items={TRADITIONS_PRODUCTS}
            variant="traditions"
          />
        </section>

        <DiwaliBanner />
        <SpecialsGrid />
        <Featured />
        <Enquiry />
      </main>

      <Footer />

      <Modals
        authOpen={authOpen}
        searchOpen={searchOpen}
        onCloseAuth={closeAuth}
        onCloseSearch={closeSearch}
        products={ALL_PRODUCTS}
      />
    </>
  );
}

export default App;
