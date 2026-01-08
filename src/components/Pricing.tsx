import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

export default function PriceComponent() {
  const plans = [
    {
      name: "Web Design & Branding",
      description: "Perfect for startups and small businesses",
      price: "₹999",
      period: "starting from",
      features: [
        "Custom logo design",
        "Brand identity package",
        "Social media assets",
        "Business card design",
        "Brand guidelines",
        "Unlimited revisions",
      ],
    },
    {
      name: "Web Development",
      description: "Complete web solutions for your business",
      price: "₹7,999",
      period: "starting from",
      features: [
        "Responsive website design",
        "domain registration",
        "SEO optimization",
        "Mobile-first approach",
        "Performance optimization",
        "unlimited revisions",
      ],
    },
    {
      name: "Ecommerce & Dashboards",
      description: "Advanced solutions for growing businesses",
      price: "₹24,999",
      period: "starting from",
      features: [
        "Full ecommerce platform",
        "Admin dashboard",
        "Payment integration",
        "Inventory management",
        "Analytics & reporting",
        "6 months support",
      ],
    },
  ];

  return (
    <div className="bg-black min-h-screen py-16 px-4 mt-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="mb-6 bg-gradient-to-b from-white to-white/20 text-transparent bg-clip-text text-center text-[40px] font-semibold px-4 max-[400px]:text-[36px] font-sora tracking-tight leading-snug ">
            Our Pricing
          </h1>
          <p className="text-center text-white text-[22px] max-[400px]:text-[18px] tracking-tight leading-snug max-w-[700px] mx-auto px-4">
            Get Your professional website, Ecommerce-App without the upfront
            costs. Prices like never seen before.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className="relative bg-gray-900/70 border-2 border-gray-800 transition-all duration-300 hover:border-gray-600 max-w-sm mx-auto w-full flex flex-col h-full"
            >
              <CardHeader className="pb-8 pt-8">
                <h3 className="text-2xl font-semibold font-sora tracking-tight text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-400 text-base mb-6 font-inter">
                  {plan.description}
                </p>
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-white font-sora">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 ml-2 font-sora">
                    {plan.period}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="pb-8 flex-grow">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full py-3 text-lg font-medium transition-all duration-300 bg-transparent border-2 border-gray-700 text-white hover:bg-white hover:text-black"
                  variant="outline"
                >
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
