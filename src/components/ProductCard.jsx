import "./ProductCard.css";

function ProductCard({ product }) {
  const discount = Math.round(product.discountPercentage || 0);
  return (
    <div className="product-card">
      <div className="product-media">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="product-image"
        />
        {discount > 0 ? (
          <span className="badge badge-discount">-{discount}%</span>
        ) : null}
      </div>

      <div className="product-content">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="product-meta">
          <span className="product-price">${product.price}</span>
          {"rating" in product ? (
            <span className="product-rating">★ {product.rating}</span>
          ) : null}
        </div>

        <button className="product-cta" type="button">Add to cart</button>
      </div>
    </div>
  );
}

export default ProductCard;

