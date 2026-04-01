import { useContext, useState, useEffect } from "react";
import { products } from "../../utils/products";

import btnIcon from "../../assets/button-icon.png";
import ProductCard from "./ProductCard";
import { ThemeContext } from "../../context/ThemeContext";

const Products = ({ headline }) => {
  const { isDarkMode } = useContext(ThemeContext);

  const categories = ["Chair", "Beds", "Sofa", "Lamp"];

  const [selectedCategory, setSelectedCategory] = useState("Chair");
  const [visibleProducts, setVisibleProducts] = useState(4);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 200);
  }, []);

  // Filter products
  const filteredProducts = products.filter(
    (product) => product.category === selectedCategory
  );

  const loadMoreProducts = () => {
    setVisibleProducts((prev) => prev + 4);
  };

  return (
    <div className={`${isDarkMode ? 'bg-gray-900 text-white' : 'bg-secondary-bg'} overflow-hidden`}>
      <div className="section-container px-4">

        {/* HEADLINE */}
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl font-bold text-center my-8 transition-all duration-700
          ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {headline}
        </h2>

        {/* CATEGORY */}
        <div
          className={`bg-[#EEEEEE] max-w-md mx-auto sm:rounded-full md:p-2.5 py-5 mb-12 transition-all duration-700
          ${animate ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
        >
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-between gap-4">
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleProducts(4);
                }}
                className={`py-1.5 sm:px-5 px-8 rounded-full transition-all duration-300 transform hover:scale-105
                ${selectedCategory === category
                    ? "bg-white text-primary shadow"
                    : "text-secondary hover:bg-primary hover:text-white"
                  }`}
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.slice(0, visibleProducts).map((product, index) => (
            <div
              key={product.id}
              className={`transition-all duration-700 transform
              ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* LOAD MORE */}
        {visibleProducts < filteredProducts.length && (
          <div
            className={`flex justify-center items-center mt-10 transition-all duration-700
            ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <button
              onClick={loadMoreProducts}
              className="text-primary font-semibold flex items-center px-5 py-2 rounded-full gap-2 hover:bg-primary hover:text-white transition-all duration-300 hover:scale-105"
            >
              View More
              <img src={btnIcon} alt="" className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;