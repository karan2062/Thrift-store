import React from "react";
import "./StoreFeatures.css";

const features = [
  {
    icon: "🚚",
    title: "Free Shipping",
    description: "Complimentary delivery on all orders over $50 across the country.",
  },
  {
    icon: "✨",
    title: "Quality Checked",
    description: "Every item is inspected and verified before it reaches your door.",
  },
  {
    icon: "↩️",
    title: "Easy Returns",
    description: "Changed your mind? Return within 14 days for a full refund.",
  },
  {
    icon: "🔒",
    title: "Secure Checkout",
    description: "Shop with confidence using encrypted and protected payments.",
  },
];

const StoreFeatures = () => {
  return (
    <section className="store-features" aria-label="Store benefits">
      <div className="store-features-inner">
        <header className="store-features-header">
          <span className="section-label">Why Rewind Vintage</span>
          <h2>Shop With Confidence</h2>
          <p>Everything you need for a smooth, trusted shopping experience.</p>
        </header>

        <div className="store-features-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreFeatures;
