import { useEffect, useState, useMemo } from "react";
import CategoryContainer from "./components/CategoryContainer";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = useMemo(() => {
    return products.reduce((previous, product) => {
      if (!previous.includes(product.category)) {
        previous.push(product.category);
      }
      return previous;
    }, []);
  }, [products]);

  const fetchProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();
      console.log(data);
      setProducts(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

const memo =   useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="all">All Categories</option>
        {categories.map((category, index) => (
          <option value={category} key={index}>
            {category}
          </option>
        ))}
      </select>
      <div>
        <h2>Categories</h2>
        <div className="categories-container">
          {categories.map((category, index) => {
            const categoryProducts = products.filter(
              (product) => product.category === category
            );
            return selectedCategory === category ||
              selectedCategory === "all" ? (
              <CategoryContainer
                key={index}
                category={category}
                products={categoryProducts}
              />
            ) : null;
          })}
        </div>
      </div>
    </>
  );
}

export default App;
