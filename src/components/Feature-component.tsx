"use client";

import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Truck, Rocket } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiWordpress,
  SiFigma,
  SiGithub,
  SiSlack,
  SiTrello,
  //   SiJavascript,
  //   SiTypescript,
  SiAngular,
  SiSanity,
  SiTailwindcss,
  SiVercel,
  SiFirebase,
  SiMongodb,
  SiPython,
  SiDocker,
  //   SiVisualstudiocode,
  SiNodedotjs,
  SiHtml5,
  SiCss3,
  SiSass,
  SiJest,
  SiRedux,
  SiGit,
  SiPostgresql,
  SiMysql,
  //   SiAmazonaws,
  SiGooglecloud,
  //   SiAzuredevops,
} from "react-icons/si";
import { motion } from "framer-motion";

export default function FeaturesSection() {
  const collaborationIconsRow1 = [
    { icon: SiReact, name: "React", color: "#61DAFB" },
    { icon: SiNextdotjs, name: "Next.js", color: "#000" },
    { icon: SiAngular, name: "Angular", color: "#DD0031" },
    { icon: SiWordpress, name: "WordPress", color: "#21759B" },
    { icon: SiSanity, name: "Sanity", color: "#F03E2F" },
    { icon: SiFigma, name: "Figma", color: "#A259FF" },
    { icon: SiGithub, name: "Github", color: "#181717" },
    { icon: SiSlack, name: "Slack", color: "#611f69" },
    { icon: SiTrello, name: "Trello", color: "#0052CC" },
    { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
    { icon: SiVercel, name: "Vercel", color: "#000" },
  ];

  const collaborationIconsRow2 = [
    { icon: SiFirebase, name: "Firebase", color: "#FFCA28" },
    { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
    { icon: SiPython, name: "Python", color: "#3776AB" },
    { icon: SiDocker, name: "Docker", color: "#2496ED" },
    // { icon: SiVisualstudiocode, name: "VS Code", color: "#007ACC" },
    { icon: SiNodedotjs, name: "Node.js", color: "#339933" },
    { icon: SiHtml5, name: "HTML5", color: "#E34F26" },
    { icon: SiCss3, name: "CSS3", color: "#1572B6" },
    { icon: SiSass, name: "Sass", color: "#CC6699" },
    { icon: SiJest, name: "Jest", color: "#C21325" },
    { icon: SiRedux, name: "Redux", color: "#764ABC" },
    { icon: SiGit, name: "Git", color: "#F05032" },
    { icon: SiPostgresql, name: "PostgreSQL", color: "#336791" },
    { icon: SiMysql, name: "MySQL", color: "#4479A1" },
    // { icon: SiAmazonaws, name: "AWS", color: "#FF9900" },
    { icon: SiGooglecloud, name: "Google Cloud", color: "#4285F4" },
    // { icon: SiAzuredevops, name: "Azure DevOps", color: "#0078D7" },
  ];

  return (
    <div className=" p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 min-[1050px]:grid-cols-3 gap-8 mb-8 max-w-5xl lg:max-w-none mx-auto">
          {/* Scale as you grow */}
          <Card className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            <div className="space-y-5">
              <div>
                <h3 className="text-white text-2xl font-semibold mb-4">
                  Scale as you grow
                </h3>
                <p className="text-zinc-400 text-base leading-snug font-inter tracking-tight ">
                  Upgrade anytime—whether you need landing page or a Dashboard .
                </p>
              </div>

              <div className="relative">
                {/* Improved Bar Chart */}
                <div className="flex items-end justify-center space-x-4 h-40 mb-4 relative">
                  {/* Background grid lines */}
                  <div className="absolute inset-0 opacity-20">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-full border-t border-zinc-600"
                        style={{ top: `${i * 25}%` }}
                      />
                    ))}
                  </div>

                  {/* Bars with animation */}
                  <motion.div
                    className="w-10 h-16 bg-gradient-to-t from-blue-600 via-blue-500 to-blue-400 rounded-t-lg shadow-lg relative z-10"
                    initial={{ height: 0 }}
                    animate={{ height: 64 }}
                    transition={{ duration: 1, delay: 0.1 }}
                  />
                  <motion.div
                    className="w-10 h-20 bg-gradient-to-t from-blue-600 via-blue-500 to-blue-400 rounded-t-lg shadow-lg relative z-10"
                    initial={{ height: 0 }}
                    animate={{ height: 80 }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                  <motion.div
                    className="w-10 h-24 bg-gradient-to-t from-blue-600 via-blue-500 to-blue-400 rounded-t-lg shadow-lg relative z-10"
                    initial={{ height: 0 }}
                    animate={{ height: 96 }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                  <motion.div
                    className="w-10 h-32 bg-gradient-to-t from-blue-600 via-blue-500 to-blue-400 rounded-t-lg shadow-lg relative z-10"
                    initial={{ height: 0 }}
                    animate={{ height: 128 }}
                    transition={{ duration: 1, delay: 0.4 }}
                  />
                  <motion.div
                    className="w-10 h-40 bg-gradient-to-t from-blue-500 via-blue-400 to-blue-300 rounded-t-lg shadow-lg relative z-10"
                    initial={{ height: 0 }}
                    animate={{ height: 160 }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>

                {/* +42% Label with glow effect */}
                <motion.div
                  className="absolute top-0 left-0 text-white font-bold text-xl bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  +42%
                </motion.div>
              </div>
            </div>
          </Card>

          {/* Shipping fast */}
          <Card className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            <div className="space-y-6">
              <div>
                <h3 className="text-white text-2xl font-semibold mb-4">
                  Shipping fast
                </h3>
                <p className="text-zinc-400 text-base leading-relaxed font-inter">
                  Making your web apps within weeks.
                </p>
              </div>

              <div className="space-y-4">
                {/* Fast Delivery */}
                <motion.div
                  className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex items-center space-x-4"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-300 to-gray-600 rounded-lg flex items-center justify-center shadow-lg">
                    <Truck className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium font-sora">
                      Fast delivery
                    </p>
                    <p className="text-zinc-400 text-sm font-sora">
                      Ready in single week
                    </p>
                  </div>
                </motion.div>

                {/* Quick Launch */}
                <motion.div
                  className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex items-center space-x-4"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-300 to-gray-600 rounded-lg flex items-center justify-center shadow-lg">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium font-sora">
                      Quick launch
                    </p>
                    <p className="text-zinc-400 text-sm font-sora">
                      Deploy instantly
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </Card>

          {/* Unlimited requests */}
          <Card className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            <div className="space-y-6">
              <div>
                <h3 className="text-white text-2xl font-semibold mb-4">
                  Unlimited requests
                </h3>
                <p className="text-zinc-400 text-base leading-snug tracking-tight font-inter">
                  Submit as many design requests as you need, one at a time.
                </p>
              </div>

              <div className="space-y-4">
                {/* Chat Message 1 */}
                <motion.div
                  className="flex items-start space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xs">
                      JD
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl rounded-tl-sm p-4 max-w-xs">
                    <p className="text-zinc-300 text-sm font-inter">
                      Hello, could you update the logo on our website?
                    </p>
                  </div>
                </motion.div>

                {/* Chat Message 2 */}
                <motion.div
                  className="flex items-start space-x-3 justify-end"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className="bg-white/60  rounded-2xl rounded-tr-sm p-4 max-w-xs shadow-lg">
                    <p className="text-white text-sm font-inter">
                      Sure, just let me send it to the team!
                    </p>
                  </div>
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" />
                    <AvatarFallback className="bg-gradient-to-br from-green-500 to-green-600 text-white text-xs">
                      SA
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
              </div>
            </div>
          </Card>
        </div>

        {/* Seamless collaboration - Increased height with 2 rows */}
        <Card className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-3xl shadow-2xl max-w-5xl lg:max-w-none mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-8 lg:space-y-0">
            <div className="lg:w-1/2">
              <h3 className="text-white text-2xl font-semibold mb-4 font-sora">
                WORLD CLASS TECH
              </h3>
              <p className="text-zinc-400 text-base leading-relaxed font-inter">
                We use the latest technology to create the best possible
                experience for our users. Ranging from next.js to Angular. From
                wordpress to sanity. From creating complex gradients to complex
                animations.
              </p>
            </div>

            <div className="lg:w-1/2 lg:pl-12">
              <div className="space-y-6">
                {/* First Row */}
                <div className="overflow-hidden">
                  <motion.div
                    className="flex space-x-4"
                    animate={{
                      x: [0, -100 * (collaborationIconsRow1.length / 2)],
                    }}
                    transition={{
                      x: {
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "loop",
                        duration: 25,
                        ease: "linear",
                      },
                    }}
                  >
                    {/* First set of icons */}
                    {collaborationIconsRow1.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <motion.div
                          key={`row1-first-${index}`}
                          className="w-16 h-16 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                          whileHover={{ scale: 1.1, y: -5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <IconComponent
                            className="w-8 h-8"
                            color={item.color}
                          />
                        </motion.div>
                      );
                    })}
                    {/* Duplicate set for seamless loop */}
                    {collaborationIconsRow1.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <motion.div
                          key={`row1-second-${index}`}
                          className="w-16 h-16 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                          whileHover={{ scale: 1.1, y: -5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <IconComponent
                            className="w-8 h-8"
                            color={item.color}
                          />
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>

                {/* Second Row - Moving in opposite direction */}
                <div className="overflow-hidden">
                  <motion.div
                    className="flex space-x-4"
                    animate={{
                      x: [-100 * (collaborationIconsRow2.length / 2), 0],
                    }}
                    transition={{
                      x: {
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "loop",
                        duration: 30,
                        ease: "linear",
                      },
                    }}
                  >
                    {/* First set of icons */}
                    {collaborationIconsRow2.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <motion.div
                          key={`row2-first-${index}`}
                          className="w-16 h-16 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                          whileHover={{ scale: 1.1, y: -5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <IconComponent className="w-8 h-8 text-white" />
                        </motion.div>
                      );
                    })}
                    {/* Duplicate set for seamless loop */}
                    {collaborationIconsRow2.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <motion.div
                          key={`row2-second-${index}`}
                          className="w-16 h-16 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                          whileHover={{ scale: 1.1, y: -5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <IconComponent className="w-8 h-8 text-white" />
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
