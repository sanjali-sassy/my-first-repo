"use client";
import React, { useEffect, useRef } from "react";
// import Link from "next/link";
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const copyrightRef = useRef<HTMLDivElement>(null);
  const bigLogoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo animation
      if (logoRef.current) {
        gsap.fromTo(
          logoRef.current,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Staggered links animation - simplified approach
      if (linksRef.current) {
        gsap.fromTo(
          linksRef.current,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Social icons animation
      if (socialRef.current) {
        // Cast the ref to HTMLElement to let TypeScript know it's a DOM element
        const socialElement = socialRef.current as HTMLElement;
        const socialLinks = socialElement.querySelectorAll("a");

        if (socialLinks && socialLinks.length > 0) {
          gsap.fromTo(
            socialLinks,
            {
              opacity: 0,
              y: 15,
              scale: 0.8,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              stagger: 0.08,
              duration: 0.6,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: footerRef.current,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      }

      // Copyright animation
      if (copyrightRef.current) {
        gsap.fromTo(
          copyrightRef.current,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 1,
            delay: 0.5,
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Floating animation for VRSA letters
      if (bigLogoRef.current) {
        // Cast the ref to HTMLElement
        const logoElement = bigLogoRef.current as HTMLElement;
        const letters = logoElement.querySelectorAll(".logo-letter");

        if (letters && letters.length > 0) {
          letters.forEach((letter, index) => {
            gsap.to(letter, {
              y: "random(-6, 6)",
              rotation: "random(-5, 5)",
              duration: 2 + index * 0.2,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              delay: index * 0.1,
            });
          });
        }
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-black text-white pt-16 pb-8 relative overflow-hidden"
    >
      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
        }}
      />

      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
          {/* Logo and Description */}
          <div className="md:col-span-5">
            <div ref={logoRef} className="mb-6">
              <div className="font-bold text-2xl mb-3 font-sora tracking-tight">
                VRSA
                <span className="text-gray-400 text-xl ml-1 tracking-normal">
                  solution
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed font-inter">
                Transforming your digital presence with innovative solutions,
                cutting-edge technology, and exceptional design.
              </p>
            </div>
          </div>

          {/* Links Sections */}

          <div ref={linksRef} className="md:col-span-3">
            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">
                Services
              </h3>
              <ul className="space-y-3">
                <li>
                  <span className="text-gray-400 text-sm">Web Development</span>
                </li>
                <li>
                  <span className="text-gray-400 text-sm">UI/UX Design</span>
                </li>
                <li>
                  <span className="text-gray-400 text-sm">
                    E-commerce Solutions
                  </span>
                </li>
                <li>
                  <span className="text-gray-400 text-sm">
                    SEO Optimization
                  </span>
                </li>
                <li>
                  <span className="text-gray-400 text-sm">CMS Development</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact and Social */}
          <div className="md:col-span-4">
            <h3 className="text-lg font-semibold mb-4 text-white">
              Get in Touch
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Have questions or need assistance? Reach out to our team.
            </p>
            <div className="flex items-center space-x-2 mb-6">
              <HiMail className="text-gray-400" />
              <a
                href="mailto:info@vrsasolutions.com"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                info@vrsasolution.agency
              </a>
            </div>
            <div ref={socialRef} className="flex space-x-4">
              <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 transition-colors p-2 rounded-full"
              >
                <FaLinkedin className="text-white text-lg" />
              </a>
              {/* <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 transition-colors p-2 rounded-full"
              >
                <FaTwitter className="text-white text-lg" />
              </a> */}
              <a
                href="https://www.instagram.com/vrsa_analytics/"
                target="_blank"
                className="bg-gray-800 hover:bg-gray-700 transition-colors p-2 rounded-full"
              >
                <FaInstagram className="text-white text-lg" />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 transition-colors p-2 rounded-full"
              >
                <FaGithub className="text-white text-lg" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-12"></div>

      {/* Big VRSA Solutions Logo at the bottom */}
      <div className="flex justify-center items-center mb-12 px-4">
        <div ref={bigLogoRef} className="text-center relative">
          <div className="flex items-center justify-center">
            <span className="logo-letter inline-block text-[70px] sm:text-[90px] font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent transform drop-shadow-lg">
              V
            </span>
            <span className="logo-letter inline-block text-[70px] sm:text-[90px] font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent transform drop-shadow-lg">
              R
            </span>
            <span className="logo-letter inline-block text-[70px] sm:text-[90px] font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent transform drop-shadow-lg">
              S
            </span>
            <span className="logo-letter inline-block text-[70px] sm:text-[90px] font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent transform drop-shadow-lg">
              A
            </span>
          </div>
          <span className="block text-3xl sm:text-4xl text-gray-400 font-semibold tracking-wider -mt-5">
            SOLUTION
          </span>

          {/* Decorative elements */}
          <div className="absolute w-20 h-20 bg-blue-500/10 rounded-full blur-xl top-0 -left-10"></div>
          <div className="absolute w-16 h-16 bg-purple-500/10 rounded-full blur-xl bottom-0 -right-8"></div>
        </div>
      </div>

      {/* Copyright */}
      <div
        ref={copyrightRef}
        className="text-center text-gray-500 text-sm px-4"
      >
        <p>© {new Date().getFullYear()} VRSA Solution. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
