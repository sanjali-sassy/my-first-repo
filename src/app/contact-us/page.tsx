import Component from "@/components/Contact-component";
import React from "react";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Link from "next/link";

const page = () => {
  return (
    <div className="w-full bg-black min-h-screen px-4 py-6">
      <Link href="/">
        <h1 className="text-white text-2xl font-sora font-semibold text-center mb-3 cursor-pointer">
          VRSA <span className="text-gray-400">solution</span>
        </h1>
      </Link>

      <Component />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default page;
