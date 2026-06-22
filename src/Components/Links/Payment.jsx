import React, { useState } from "react";
import "./Payment.css";

const Payment = () => {
  const [formData, setFormData] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!/^\d{16}$/.test(formData.cardNumber))
      newErrors.cardNumber = "Card number must be 16 digits";
    if (!/^\d{2}\/\d{2}$/.test(formData.expiry))
      newErrors.expiry = "Expiry must be MM/YY";
    if (!/^\d{3}$/.test(formData.cvv))
      newErrors.cvv = "CVV must be 3 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Payment successful!");
      setFormData({ name: "", cardNumber: "", expiry: "", cvv: "" });
    }
  };

  return (
    <div className="payment-page">
      <h1>Payment Details</h1>
      <form className="payment-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name on Card</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Card Number</label>
          <input
            type="text"
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
          />
          {errors.cardNumber && <span className="error">{errors.cardNumber}</span>}
        </div>

        <div className="form-group">
          <label>Expiry (MM/YY)</label>
          <input
            type="text"
            name="expiry"
            value={formData.expiry}
            onChange={handleChange}
          />
          {errors.expiry && <span className="error">{errors.expiry}</span>}
        </div>

        <div className="form-group">
          <label>CVV</label>
          <input
            type="text"
            name="cvv"
            value={formData.cvv}
            onChange={handleChange}
          />
          {errors.cvv && <span className="error">{errors.cvv}</span>}
        </div>

        <button type="submit" className="pay-btn">Pay Now</button>
      </form>
    </div>
  );
};

export default Payment;
