import React, { useState } from "react";
import "./Newsletter.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="newsletter" aria-label="Newsletter signup">
      <div className="newsletter-inner">
        <div className="newsletter-content">
          <span className="section-label">Stay in the Loop</span>
          <h2>Get Exclusive Deals & New Arrivals</h2>
          <p>
            Subscribe to our newsletter and be the first to know about flash sales,
            fresh drops, and member-only discounts.
          </p>

          {submitted ? (
            <p className="newsletter-success" role="status">
              Thank you for subscribing! Check your inbox for a welcome offer.
            </p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
              />
              <button type="submit">Subscribe</button>
            </form>
          )}

          <p className="newsletter-note">No spam. Unsubscribe anytime.</p>
        </div>

        <div className="newsletter-perks" aria-hidden="true">
          <div className="perk-item">
            <strong>10% Off</strong>
            <span>First order welcome gift</span>
          </div>
          <div className="perk-item">
            <strong>Weekly</strong>
            <span>Curated deal alerts</span>
          </div>
          <div className="perk-item">
            <strong>Early Access</strong>
            <span>Before public sales</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
