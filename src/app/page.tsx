import Feature from "@/components/Feature";
import Home from "@/components/Home";
import Navbar from "@/components/navbar";
import Aboutussection from "@/components/AboutUs";
import React from "react";
import CtaComponent from "@/components/Main-cta";
import AnimatedAccordion from "@/components/Accordian";
import Footer from "@/components/Footer";
import WhatsappButton from "@/components/FloatingWP";
import FloatingBrochureButton from "@/components/Brochure";
// import PriceComponent from "@/components/Pricing";

const page = () => {
  return (
    <div className="bg-black scroll-smooth">
      <Navbar />
      <Home />
      <Feature />
      <Aboutussection />
      <CtaComponent />
      <AnimatedAccordion />
      <Footer />
      <WhatsappButton />
      <FloatingBrochureButton />
    </div>
  );
};

export default page;
