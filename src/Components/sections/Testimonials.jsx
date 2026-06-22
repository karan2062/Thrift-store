import React from "react";
import "./Testimonials.css";

const reviews = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Regular Shopper",
    rating: 5,
    text: "Found an amazing vintage jacket at a fraction of retail price. Quality exceeded my expectations and shipping was fast!",
  },
  {
    id: 2,
    name: "James Chen",
    role: "Tech Buyer",
    rating: 5,
    text: "The gadget section is incredible. Bought a controller and headphones — both arrived in perfect condition. Will definitely order again.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Beauty Enthusiast",
    rating: 4,
    text: "Love the curated beauty picks. Great prices on premium brands and the product descriptions helped me choose confidently.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials" aria-label="Customer reviews">
      <div className="testimonials-inner">
        <header className="testimonials-header">
          <span className="section-label">Testimonials</span>
          <h2>What Our Customers Say</h2>
          <p>Real feedback from shoppers who love finding great deals at Rewind Vintage.</p>
        </header>

        <div className="testimonials-grid">
          {reviews.map((review) => (
            <article key={review.id} className="testimonial-card">
              <div className="testimonial-stars" aria-label={`${review.rating} out of 5 stars`}>
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>
              <blockquote>
                <p>&ldquo;{review.text}&rdquo;</p>
              </blockquote>
              <footer className="testimonial-author">
                <div className="author-avatar" aria-hidden="true">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <cite>{review.name}</cite>
                  <span>{review.role}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
