import Footer from "@/components/Footer";
import { ServicesSection } from "@/components/Service-section";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="bg-black w-full py-6 px-4">
      <Link href="/">
        <h1 className="text-white text-2xl font-sora font-semibold text-center mb-3 cursor-pointer">
          VRSA <span className="text-gray-400">solution</span>
        </h1>
      </Link>

      <ServicesSection />
      <Footer />
    </div>
  );
};

export default page;
