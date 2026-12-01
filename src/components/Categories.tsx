interface Category {
  href: string;
  image: string;
  alt: string;
  label: string;
}

const categories: Category[] = [
  {
    href: '#enquiry',
    image: '/assets/img_73ecaf43c3e4442c8c12e8ca41ef0828e9978526.png',
    alt: 'Corporate Gifting',
    label: 'CORPORATE',
  },
  {
    href: '#celebration',
    image: '/assets/img_91f95ee8d65935740807eb1bd1c795e6ef35b20c.png',
    alt: 'Pan India Home Deliveries',
    label: 'PAN INDIA HOME DELIVERIES',
  },
  {
    href: '#celebration',
    image: '/assets/img_ad156583cc3252126a0767d0760cd67974cc96ad.png',
    alt: 'Thanjavur Deliveries',
    label: 'THANJAVUR DELIVERIES',
  },
  {
    href: '#gifting-banner',
    image: '/assets/img_2c306bd036305444ff279c833dce011410d25d0b.png',
    alt: 'Wedding Sweets',
    label: 'WEDDING',
  },
  {
    href: '#gifting-banner',
    image: '/assets/img_cde1508923b92616746299b8b19500e5f91a8273.png',
    alt: 'Gifting Boxes',
    label: 'GIFTING',
  },
];

function Categories() {
  return (
    <section className="categories-section" id="categories" aria-label="Delivery and Occasion Categories">
      <div className="categories-track">
        {categories.map((category) => (
          <a href={category.href} className="category-card" key={category.label} data-reveal>
            <div className="category-img-wrap">
              <img src={category.image} alt={category.alt} />
            </div>
            <span className="category-label">{category.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Categories;
