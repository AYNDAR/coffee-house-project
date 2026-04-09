// src/pages/Home.tsx
import React from "react"; // 👈 ADD THIS LINE
import Hero from "../assets/components/sections/Hero";
import BestSellers from "../assets/components/sections/BestSellers";
import Delivery from "../assets/components/sections/Delivery";
import AboutUs from "../assets/components/sections/AboutUs";
import WhyChooseUs from "../assets/components/sections/WhyChooseUs";
import Testimonials from "../assets/components/sections/Testimonials";
import Blog from "../assets/components/sections/Blog";
import Contact from "../assets/components/sections/Contact";

function Home() {
  return (
    <main>
      <Hero />
      <BestSellers />
      <Delivery />
      <AboutUs />
      <WhyChooseUs />
      <Testimonials />
      <Blog />
      <Contact />
    </main>
  );
}

export default Home;
