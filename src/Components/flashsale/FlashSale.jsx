import React, { useEffect, useState } from "react";
import "./FlashSale.css";
import { useCart } from "../../CartContext";

const CARDS_PER_ROW = 4;

const FlashSale = () => {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 19,
    seconds: 56,
  });

  const { addToCart } = useCart();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products.slice(0, 8)));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    if (products.length === 0) return;
    setCurrentIndex((prev) => {
      const next = prev + CARDS_PER_ROW;
      return next >= products.length ? 0 : next;
    });
  };

  const visibleProducts = products.slice(
    currentIndex,
    currentIndex + CARDS_PER_ROW
  );

  return (
    <div className="flash-sale">
      <div className="flash-header">
        <h2 className="flash-title">
          Today's <span>Flash Sales</span>
        </h2>

        <div className="timer">
          <div><p>Days</p><h3>{String(timeLeft.days).padStart(2, "0")}</h3></div>
          <div><p>Hours</p><h3>{String(timeLeft.hours).padStart(2, "0")}</h3></div>
          <div><p>Minutes</p><h3>{String(timeLeft.minutes).padStart(2, "0")}</h3></div>
          <div><p>Seconds</p><h3>{String(timeLeft.seconds).padStart(2, "0")}</h3></div>
        </div>
      </div>

      <div className="product-row">
        <div className="product-cards">
          {visibleProducts.map((p) => (
            <div key={p.id} className="product-card">
              <div className="discount-tag">-{10 + (p.id % 30)}%</div>
              <img src={p.thumbnail} alt={p.title} />
              <h4>{p.title}</h4>
              <p className="price">
                ${p.price} <span className="old-price">${(p.price * 1.2).toFixed(0)}</span>
              </p>
              <div className="rating">⭐ {p.rating}</div>
              <button className="add-btn" onClick={() => addToCart(p)}>
                Add To Cart
              </button>
            </div>
          ))}
        </div>

        <button
          className="carousel-arrow"
          onClick={handleNext}
          aria-label="Next products"
          disabled={products.length <= CARDS_PER_ROW}
        >
          →
        </button>
      </div>
    </div>
  );
};

export default FlashSale;
