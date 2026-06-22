import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Shop.css";
import { useCart } from "../../CartContext";
import { shopCategories } from "../../data/shopProducts";

const Shop = () => {
  const { addToCart } = useCart();
  const location = useLocation();

  useEffect(() => {
    const highlightId = location.state?.highlight;
    if (!highlightId) return;

    const element = document.getElementById(`product-${highlightId}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      element.classList.add("shop-product-highlight");
      const timer = setTimeout(() => element.classList.remove("shop-product-highlight"), 2000);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  const handleAddToCart = (product) => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      rating: product.rating,
    });
  };

  return (
    <div className="shop-page">
      <header className="shop-header">
        <h1>Shop</h1>
        <p>Browse our curated collection — organized by category.</p>
      </header>

      {shopCategories.map((category) => (
        <section key={category.id} className="shop-category" id={category.id}>
          <h2 className="shop-category-title">{category.title}</h2>
          <div className="shop-product-grid">
            {category.products.map((product) => (
              <article
                key={product.id}
                id={`product-${product.id}`}
                className="shop-product-card"
              >
                <div className="discount-tag">-{product.discount}%</div>
                <div className="shop-card-image">
                  <img src={product.thumbnail} alt={product.title} loading="lazy" />
                </div>
                <h4>{product.title}</h4>
                <p className="shop-product-desc">{product.description}</p>
                <p className="price">
                  ${product.price}{" "}
                  <span className="old-price">
                    ${Math.round(product.price * (1 + product.discount / 100))}
                  </span>
                </p>
                <div className="rating">⭐ {product.rating}</div>
                <button
                  type="button"
                  className="add-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add To Cart
                </button>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Shop;
