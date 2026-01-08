import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

const servicesDetails = [
  {
    id: 1,
    title: "Web Design UI/UX",
    fullDescription: `
We create stunning, user-first web designs that not only look beautiful but are strategically crafted to convert. Our design process is rooted in user psychology and accessibility to ensure a seamless journey for every visitor. Whether it's a landing page or a complete multi-page platform, we build interfaces that feel intuitive and purposeful.
    `,
    keyBenefits: [
      "100% custom-tailored UI designs",
      "Responsive layouts optimized for all devices",
      "Wireframes and interactive prototypes",
      "Figma-based mockups for precision review",
      "User persona and journey mapping",
      "Unlimited revisions until satisfaction",
    ],
    idealFor: [
      "Startups wanting a unique presence",
      "Businesses aiming for higher engagement",
      "Products needing conversion-focused UX",
    ],
  },
  {
    id: 2,
    title: "Brand Identity",
    fullDescription: `
Your brand isn't just a logo—it's your voice, your vibe, and your first impression. We design complete brand identity systems that give your business a consistent, professional presence across all platforms. We define how your brand looks, feels, and communicates with your audience.
    `,
    keyBenefits: [
      "Logo with different orientations (horizontal, vertical, icon-only)",
      "Primary and secondary color palettes",
      "Font pairing and typography guide",
      "Brand voice & tone definition",
      "Business card and stationery templates",
      "Social media identity kit",
    ],
    idealFor: [
      "New businesses building their identity",
      "Rebranding efforts",
      "Creators or influencers building personal brands",
    ],
  },
  {
    id: 3,
    title: "Web Development",
    fullDescription: `
We build robust, secure, and scalable websites using modern tech stacks tailored to your needs. From single-page apps to large-scale backend-powered platforms, our full-stack development ensures performance, security, and maintainability at every step.
    `,
    keyBenefits: [
      "Front-end & back-end architecture",
      "Responsive web applications",
      "API integrations (payment, maps, third-party apps)",
      "Fully optimized for SEO & speed",
      "Mobile-first coding practices",
      "Cloud deployment with CI/CD options",
    ],
    idealFor: [
      "Businesses needing custom solutions",
      "Tech startups building from scratch",
      "Web apps needing real-time features",
    ],
  },
  {
    id: 4,
    title: "E-commerce Solutions",
    fullDescription: `
Our e-commerce services provide everything you need to start selling online—from beautifully designed product pages to secure payment gateways. We customize every solution to fit your business model, whether you're a boutique brand or a large catalog store.
    `,
    keyBenefits: [
      "Custom online storefronts",
      "Cart & checkout flows",
      "Razorpay, Stripe, PayPal integrations",
      "Product and stock management systems",
      "Order tracking dashboard",
      "Customer review and wishlist features",
    ],
    idealFor: [
      "Retail brands moving online",
      "Small businesses launching stores",
      "Product-based influencers",
    ],
  },
  {
    id: 5,
    title: "Dashboard & Inventory",
    fullDescription: `
Gain full control of your operations with custom dashboards and inventory systems tailored to your workflow. We design user-friendly interfaces for real-time analytics, stock tracking, team permissions, and more.
    `,
    keyBenefits: [
      "Role-based access and admin panels",
      "Real-time data sync",
      "Product and warehouse management",
      "Sales and transaction reports",
      "Notifications and automated alerts",
      "API-based integration with existing ERP",
    ],
    idealFor: [
      "Businesses with growing inventory",
      "Startups needing performance insights",
      "Teams managing internal workflows",
    ],
  },
  {
    id: 6,
    title: "Graphic Design",
    fullDescription: `
From social media creatives to print-ready designs, we deliver graphics that make your brand pop. Whether it's a one-time poster or a full brand campaign, we bring creativity, clarity, and consistency.
    `,
    keyBenefits: [
      "Posters, banners & marketing flyers",
      "YouTube thumbnails & reels",
      "Social media templates for Instagram, LinkedIn, Facebook",
      "Business cards, brochures, and pitch decks",
      "Event graphics and merchandise",
      "Fast turnaround on urgent needs",
    ],
    idealFor: [
      "Digital creators & influencers",
      "Agencies looking for creative support",
      "Startups launching campaigns",
    ],
  },
];

export function ServicesSection() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-2 py-20">
        {/* Header Section */}
        <div className="text-center mb-20">
          {/* <Badge
            variant="outline"
            className="mb-6 px-4 py-2 text-sm font-medium border-zinc-700 text-zinc-300 bg-zinc-900/50"
          >
            <Sparkles className="w-4 h-4 mr-2 text-blue-400" />
            Our Services
          </Badge> */}

          <h1 className="text-4xl md:text-5xl font-semibold mb-8 leading-tight font-sora">
            <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Crafting Digital
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Excellence
            </span>
          </h1>

          <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light font-inter">
            At VRSA Solutions, we craft powerful digital experiences that are
            tailored to your vision and business goals. From pixel-perfect
            designs to fully scalable web systems, we bring your ideas to life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          {servicesDetails.map((service, index) => (
            <Card
              key={service.id}
              className="group relative overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-900/50 border-zinc-800 hover:border-zinc-700 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              {/* Card Number */}
              <div className="absolute top-6 right-6 text-6xl font-bold text-zinc-800 group-hover:text-zinc-700 transition-colors">
                {String(index + 1).padStart(2, "0")}
              </div>

              <CardHeader className="pb-6 relative z-10">
                <CardTitle className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors font-sora">
                  {service.title}
                </CardTitle>
                <p className="text-zinc-300 leading-relaxed text-base font-light font-inter">
                  {service.fullDescription.trim()}
                </p>
              </CardHeader>

              <CardContent className="space-y-8 relative z-10">
                {/* Key Benefits */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <h3 className="text-lg font-semibold text-white">
                      Key Benefits
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {service.keyBenefits.map((benefit, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
                      >
                        <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        <span className="text-zinc-300 text-sm leading-relaxed font-inter">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ideal For */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-5 h-5 text-blue-500" />
                    <h3 className="text-lg font-semibold text-white">
                      Perfect For
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {service.idealFor.map((item, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-white ">
                        <span className="text-gray-800 text-sm font-medium font-inter">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                {/* <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 group/btn">
                  Learn More About {service.title}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button> */}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center font-sora">
          <div className="inline-block p-8 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-800 border border-zinc-700">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Digital Presence?
            </h2>
            <p className="text-zinc-400 mb-8 max-w-2xl mx-auto text-lg font-light font-inter">
              Let&apos;s discuss how VRSA Solutions can help bring your vision
              to life with our comprehensive digital services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact-us">
                <Button
                  size="lg"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
                >
                  Get Started Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
