import ProductCard from "./ProductCard";
import "./CategoryContainer.css";

function CategoryContainer({ category, products }) {
  return (
    <div className="category-container">
      <h3>{category}</h3>
      <div className="products-container">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default CategoryContainer;

