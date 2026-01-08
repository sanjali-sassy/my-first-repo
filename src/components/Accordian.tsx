"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

const accordionData: AccordionItem[] = [
  {
    id: "1",
    title: "What kind of websites do you design?",
    content:
      "We design and develop custom websites tailored to your business goals. Whether it's a portfolio, business site, or landing page — we ensure it's fast, mobile-friendly, and visually stunning.",
  },
  {
    id: "2",
    title: "Can you create dashboards or web apps for my business?",
    content:
      "Yes! We build powerful dashboards, admin panels, and custom applications such as inventory management, analytics platforms, and client portals using modern tech like Next.js, Node.js, and MongoDB.",
  },
  {
    id: "3",
    title: "Do you provide logo and branding services?",
    content:
      "Absolutely. We help build your brand identity from scratch — including logo design, typography, color palette, brand guidelines, and everything else needed to stand out in the market.",
  },
  {
    id: "4",
    title: "Can you design graphics like posters or thumbnails?",
    content:
      "Yes, we design high-quality graphics for social media, YouTube, ads, events, and more — including posters, banners, thumbnails, and layouts that match your brand's style and message.",
  },
  {
    id: "5",
    title: "How do we get started working with you?",
    content:
      "Just contact us through our form or click the WhatsApp button to discuss your project. We’ll understand your goals, suggest the best solution, and send you a custom quote.",
  },
];

interface AccordionItemProps {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItemComponent({
  item,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  return (
    <motion.div
      className="border border-gray-800 rounded-xl overflow-hidden bg-gray-900/50 backdrop-blur-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.button
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800/50 transition-colors duration-200"
        onClick={onToggle}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <h3 className="text-lg font-medium font-sora text-white">
          {item.title}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-blue-400" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <motion.div
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              exit={{ y: -10 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              className="px-6 pb-4"
            >
              <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-4" />
              <p className="text-gray-400 font-inter leading-relaxed">
                {item.content}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function AnimatedAccordion() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <div className=" bg-black relative overflow-hidden mt-10 max-[500px]:mt-2">
      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-6 bg-gradient-to-b from-white to-white/20 text-transparent bg-clip-text text-center text-[40px] font-semibold px-4 max-[400px]:text-[36px] font-sora tracking-tight leading-snug ">
              Frequently Asked Questions
            </h1>
          </motion.div>

          {/* Accordion */}
          <motion.div
            className="space-y-8 "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {accordionData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <AccordionItemComponent
                  item={item}
                  isOpen={openItems.has(item.id)}
                  onToggle={() => toggleItem(item.id)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
