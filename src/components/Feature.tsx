import React from "react";
import Marquee from "./Marquee";
import FeaturesSection from "./Feature-component";
import WhyChooseUs from "./WhychooseUs";
import ServicesSection from "./Service";

const Feature = () => {
  return (
    <section className="bg-black  w-full " id="work">
      <div className="w-full px-10 max-[500px]:px-4">
        <Marquee />
      </div>
      <h1 className="my-10 bg-gradient-to-b from-white to-white/20 text-transparent bg-clip-text text-center text-[40px] font-semibold px-4 max-[400px]:text-[36px] font-sora tracking-tight leading-snug ">
        Your scalable,
        <br /> dedicated Dev team
      </h1>
      <p className="text-center text-white text-[22px] max-[400px]:text-[18px] tracking-tight leading-snug max-w-[700px] mx-auto px-4">
        Get Your professional website, Ecommerce-App without the upfront costs.
        We design, optimize, and maintain. business.
      </p>
      <div
        className="mt-10 max-[400px]:px-2 px-5 min-[600px]:px-16 min-[800px]:px-28 max-w-[1400px] mx-auto"
        id="dynamics"
      >
        <FeaturesSection />
      </div>

      <div className="px-8 max-[500px]:px-4 max-w-[1400px] mx-auto mt-10">
        <WhyChooseUs />
      </div>
      <div className="mt-5" id="services">
        <ServicesSection />
      </div>
    </section>
  );
};

export default Feature;
