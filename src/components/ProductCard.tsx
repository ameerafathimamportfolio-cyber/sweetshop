import type { Product } from '../../shared/products';

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card" data-reveal>
      <div className={`product-thumb-wrap${product.padded ? ' is-padded' : ''}`}>
        <img
          src={product.image}
          alt={product.name}
          className={`product-thumb${product.contain ? ' contain-fit' : ''}`}
          loading="lazy"
        />
        {product.bestseller && (
          <img
            src="/assets/img_286361ae8c4f0424da32dba24836036f4a23d511.png"
            alt="Best Seller"
            className="bestseller-ribbon"
          />
        )}
      </div>
      <div className="product-meta">
        <h3 className="product-title">{product.name}</h3>
        <div
          className="product-rating-row"
          aria-label={
            product.reviews > 0 ? `${product.rating} out of 5 stars from ${product.reviews} reviews` : undefined
          }
        >
          {product.reviews > 0 && (
            <>
              <div className="stars">
                {Array.from({ length: 5 }, (_, index) => (
                  <span className={index < product.rating ? 'star-filled' : 'star-empty'} aria-hidden="true" key={index}>
                    ★
                  </span>
                ))}
              </div>
              <span className="review-count">
                {product.reviews} {product.reviews === 1 ? 'review' : 'reviews'}
              </span>
            </>
          )}
        </div>
        <div className="product-price-row">
          <span className="product-price">{product.price}</span>
          <span className="product-weight">{product.weight}</span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
