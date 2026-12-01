function GiftingBanner() {
  return (
    <section className="gifting-banner" id="gifting-banner">
      <div
        className="gifting-banner-bg"
        data-parallax
        style={{ backgroundImage: "url('/assets/img_cde1508923b92616746299b8b19500e5f91a8273.png')" }}
      ></div>
      <div className="gifting-banner-overlay"></div>
      <div className="gifting-ornate-box" data-reveal>
        <img src="/assets/img_2668fd06f2d3c0c932f1d29a53b7998cacd44746.png" alt="" className="ornate-top" />
        <div className="gifting-banner-content">
          <h2 className="banner-heading-white">Spread Love Through Gifts</h2>
          <a href="#enquiry" className="btn-gradient">
            Know More
          </a>
        </div>
        <img src="/assets/img_2bac489b05f2b8a67155cb6d9bbfd9c8815916bb.png" alt="" className="ornate-bottom" />
      </div>
    </section>
  );
}

function DiwaliBanner() {
  return (
    <section className="diwali-banner" id="diwali-special">
      <div
        className="diwali-banner-bg"
        data-parallax
        style={{ backgroundImage: "url('/assets/img_2c306bd036305444ff279c833dce011410d25d0b.png')" }}
      ></div>
      <div className="diwali-banner-overlay"></div>
      <div className="diwali-banner-content" data-reveal>
        <span className="diwali-kicker">HAPPY DIWALI</span>
        <h2 className="banner-heading-ivory">
          Bring Home Mithai
          <br />
          Bring Home Dipawali
        </h2>
        <p className="diwali-desc">
          Known For Our Dry Gulab Jamun, Chandra Kala &amp; Surya Kala All Around The Nation, Our Menu Is Exclusively
          Made For Traditional Sweet Lovers.
        </p>
      </div>
    </section>
  );
}

function SpecialsGrid() {
  return (
    <section className="specials-grid-section" id="specials-grid">
      <div className="specials-grid">
        <div className="special-photo top-left" data-reveal>
          <img src="/assets/img_b502b210dbc978d70d869674bd7e2ba0d7d8167c.png" alt="Dussehra Special Sweets" />
        </div>
        <div
          className="special-card top-right"
          data-reveal
          style={{ backgroundImage: "url('/assets/img_2da2261bf8c09da1dddc6538cc3794aea9201be3.png')" }}
        >
          <div className="special-card-inner">
            <h3 className="special-title">Dussehra Special</h3>
            <p className="special-text">
              Known For Our Dry Gulab Jamun, Chandra Kala &amp; Surya Kala All Around The Nation, Our Menu Is
              Exclusively Made For Traditional Sweet Lovers.
            </p>
            <a href="#traditions" className="btn-gradient btn-explore">
              EXPLORE NOW
            </a>
          </div>
        </div>
        <div
          className="special-card bottom-left"
          data-reveal
          style={{ backgroundImage: "url('/assets/img_6f5ba7588b5badad5d6f6f3974a319ffd03f36ae.png')" }}
        >
          <div className="special-card-inner">
            <h3 className="special-title">Diwali Special</h3>
            <p className="special-text">
              Known For Our Dry Gulab Jamun, Chandra Kala &amp; Surya Kala All Around The Nation, Our Menu Is
              Exclusively Made For Traditional Sweet Lovers.
            </p>
            <a href="#celebration" className="btn-gradient btn-explore">
              EXPLORE NOW
            </a>
          </div>
        </div>
        <div className="special-photo bottom-right" data-reveal>
          <img src="/assets/img_8579074c53bbc1dfa3c04aafddbe11e1ac71c0b4.png" alt="Diwali Special Mithai" />
        </div>
      </div>
    </section>
  );
}

export { DiwaliBanner, GiftingBanner, SpecialsGrid };
