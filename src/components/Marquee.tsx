"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

const images = [
  "service1.png",
  "service2.jpg",
  "service3.png",
  "servicenew1.png",
  "service101.png",
  "service6.png",
  "servicenew2.png",
];

const duplicatedImages = [...images, ...images];

const Marquee = () => {
  return (
    <div className="overflow-hidden w-full bg-black py-6 relative">
      {/* Left Gradient */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-32 z-10 max-[500px]:hidden"
        style={{
          background: "linear-gradient(to right, #000 10%, transparent 100%)",
        }}
      />
      {/* Right Gradient */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-32 z-10 max-[500px]:hidden"
        style={{
          background: "linear-gradient(to left, #000 10%, transparent 100%)",
        }}
      />
      <motion.div
        className="flex gap-10 min-w-max"
        style={{ willChange: "transform" }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          duration: 30,
          ease: "linear",
        }}
      >
        {duplicatedImages.map((img, idx) => (
          <motion.div
            key={idx}
            className="flex-shrink-0 flex items-center justify-center"
            whileHover={{
              scale: 1.08,
              zIndex: 20,
              boxShadow: "0 8px 32px 0 rgba(0,0,0,0.45)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Image
              src={`/${img}`}
              alt={`Service ${(idx % images.length) + 1}`}
              width={300}
              height={200}
              className="object-contain w-[600px] rounded-xl transition-all duration-300"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
