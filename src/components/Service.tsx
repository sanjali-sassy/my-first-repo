"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Palette,
  Code,
  ShoppingCart,
  BarChart3,
  Brush,
  Sparkles,
  ArrowRight,
  //   Monitor,
  //   Smartphone,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: "Web Design UI/UX",
      description:
        "Beautiful, user-centered designs that convert visitors into customers with modern interfaces and seamless user experiences.",
      image: "/img6.png",
      icon: Palette,
      badge: "Design",
      features: [
        "Responsive Design",
        "User Research",
        "Unlimited Revisions",
        "Wireframing",
        "Mockups",
        "Prototyping",
      ],
      delay: 0.1,
    },
    {
      id: 2,
      title: "Brand Identity",
      description:
        "Complete brand identity packages including logo design, color schemes, typography, and brand guidelines.",
      image: "/newservice.jpg",
      icon: Sparkles,
      badge: "Branding",
      features: [
        "Logo Design",
        "Brand Guidelines",
        "Color Palette",
        "Typography",
      ],
      delay: 0.2,
    },
    {
      id: 3,
      title: "Web Development",
      description:
        "Full-stack web development with modern technologies, optimized performance, and scalable architecture.",
      image: "/servicenew2.png",
      icon: Code,
      badge: "Development",
      features: [
        "Domain Hosting",
        "Scalability",
        "Database Design",
        "API Integration",
        "Optimization",
        "Domain Purchase",
      ],
      delay: 0.3,
    },
    {
      id: 4,
      title: "E-commerce Solutions",
      description:
        "Complete e-commerce platforms with payment integration, inventory management, and customer analytics.",
      image: "/img9.png",
      icon: ShoppingCart,
      badge: "E-commerce",
      features: [
        "Payment Gateway",
        "Inventory System",
        "Order Management",
        "Analytics",
      ],
      delay: 0.4,
    },
    {
      id: 5,
      title: "Dashboard & Inventory",
      description:
        "Custom admin dashboards and inventory management systems with real-time data visualization and reporting.",
      image: "/img10.png",
      icon: BarChart3,
      badge: "Dashboard",
      features: [
        "Real-time Data",
        "Custom Reports",
        "User Management",
        "Analytics",
      ],
      delay: 0.5,
    },
    {
      id: 6,
      title: "Graphic Design",
      description:
        "Creative graphic design services including posters, thumbnails, logos, social media graphics, and marketing materials.",
      image: "/img1.png",
      icon: Brush,
      badge: "Graphics",
      features: [
        "Poster Design",
        "Thumbnails",
        "Logo Creation",
        "Social Media",
      ],
      delay: 0.6,
    },
  ];

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className=" bg-gradient-to-b from-white to-white/20 text-transparent bg-clip-text text-center text-[40px] font-semibold px-4 max-[400px]:text-[36px] font-sora tracking-tight leading-snug mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Services
          </motion.h2>
          <motion.p
            className="text-center text-white text-[22px] max-[400px]:text-[18px] tracking-tight leading-snug max-w-[700px] mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From concept to completion, we offer comprehensive digital solutions
            to bring your vision to life
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: service.delay }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden h-full flex flex-col">
                  {/* Service Image */}
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Icon and Badge Overlay */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center shadow-lg">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <Badge className="bg-white/10 backdrop-blur-sm text-white border border-white/20">
                        {service.badge}
                      </Badge>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex-grow space-y-4">
                      <div>
                        <h3 className="text-white text-xl font-semibold mb-3 group-hover:text-zinc-200 transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="text-zinc-400 text-sm leading-relaxed font-inter">
                          {service.description}
                        </p>
                      </div>

                      {/* Features List */}
                      <div className="space-y-3">
                        <h4 className="text-zinc-300 text-sm font-medium">
                          Key Features:
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {service.features.map((feature, index) => (
                            <motion.div
                              key={feature}
                              className="flex items-center space-x-2"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.3,
                                delay: service.delay + 0.1 + index * 0.05,
                              }}
                            >
                              <div className="w-1.5 h-1.5 bg-white rounded-full" />
                              <span className="text-zinc-400 text-xs font-inter">
                                {feature}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* CTA Button - Always at bottom */}
                    <Link href="/services">
                      <div className="mt-6 pt-4 border-t border-white/10 ">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button className="w-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/20 rounded-xl group/btn transition-all duration-300 cursor-pointer">
                            <span className="font-inter">Learn More</span>
                            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                          </Button>
                        </motion.div>
                      </div>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        {/* <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-6 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
              <div className="text-left">
                <h3 className="text-white text-2xl font-semibold mb-2">
                  Ready to Start Your Project?
                </h3>
                <p className="text-zinc-400 font-inter">
                  Let&apos;s discuss how we can bring your vision to life with
                  our expert services.
                </p>
              </div>
              <div className="flex space-x-4">
                <Button className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/20 rounded-xl transition-all duration-300">
                  <Monitor className="w-4 h-4 mr-2" />
                  View Portfolio
                </Button>
                <Button className="bg-white hover:bg-zinc-200 text-black border-0 rounded-xl transition-all duration-300">
                  <Smartphone className="w-4 h-4 mr-2" />
                  Get Quote
                </Button>
              </div>
            </div>
          </Card>
        </motion.div> */}
      </div>
    </div>
  );
}
