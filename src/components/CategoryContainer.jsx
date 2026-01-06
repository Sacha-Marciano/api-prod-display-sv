import ProductCard from "./ProductCard";
import "./CategoryContainer.css";

function CategoryContainer({ category, products }) {
  return (
    <section className="category-container">
      <div className="category-header">
        <h3 className="category-title">{category}</h3>
      </div>
      <div className="products-container">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default CategoryContainer;

