import React from "react";
import MainBody from "./MainBody";
import StoreFeatures from "./sections/StoreFeatures";
import Testimonials from "./sections/Testimonials";
import Newsletter from "./sections/Newsletter";

const HomePage = () => {
  return (
    <>
      <MainBody />
      <StoreFeatures />
      <Testimonials />
      <Newsletter />
    </>
  );
};

export default HomePage;
