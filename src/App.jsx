import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PageLayout from "./Components/PageLayout";
import HomePage from "./Components/HomePage";
import Shop from "./Components/Links/Shop";
import Categories from "./Components/Links/Catagories";
import About from "./Components/Links/About";
import Contact from "./Components/Links/Contact";
import Cart from "./Components/Links/Cart"; // ✅ correct path
import { CartProvider } from "./CartContext";
import Payment from "./Components/Links/Payment";
import SignIn from "./Components/Links/SignIn";
import SignUp from "./Components/Links/SignUp";

const App = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <PageLayout>
                <HomePage />
              </PageLayout>
            }
          />
          <Route
            path="/shop"
            element={
              <PageLayout>
                <Shop />
              </PageLayout>
            }
          />
          <Route
            path="/categories"
            element={
              <PageLayout>
                <Categories />
              </PageLayout>
            }
          />
          <Route
            path="/about"
            element={
              <PageLayout>
                <About />
              </PageLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <PageLayout>
                <Contact />
              </PageLayout>
            }
          />
          <Route
            path="/cart"
            element={
              <PageLayout>
                <Cart />
              </PageLayout>
            }
          />

          <Route
            path="/payment"
            element={
              <PageLayout>
                <Payment />
              </PageLayout>
            }
          />
          <Route
            path="/signin"
            element={
              <PageLayout>
                <SignIn />
              </PageLayout>
            }
          />
          <Route
            path="/signup"
            element={
              <PageLayout>
                <SignUp />
              </PageLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;
