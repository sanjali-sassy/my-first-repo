"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Clock, CheckCircle, Star, Trophy } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  return (
    <div className=" p-6 pb-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="mb-6 bg-gradient-to-b from-white to-white/20 text-transparent bg-clip-text text-center text-[40px] font-semibold px-4 max-[400px]:text-[36px] font-sora tracking-tight leading-snug "
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Why Choose Us?
          </motion.h2>
          <motion.p
            className="text-center text-white text-[22px] max-[400px]:text-[18px] tracking-tight leading-snug max-w-[700px] mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We deliver exceptional web experiences with unmatched quality and
            reliability
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl lg:max-w-none mx-auto ">
          {/* Unlimited Revisions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="bg-white/10 backdrop-blur-xl border border-white/15 p-8 rounded-3xl shadow-2xl h-full">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 bg-gradient-to-br from-gray-300 to-gray-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <RefreshCw className="w-8 h-8 text-white" />
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                    Unlimited
                  </Badge>
                </div>

                <div>
                  <h3 className="text-white text-2xl font-semibold mb-4">
                    Unlimited Revisions
                  </h3>
                  <p className="text-zinc-400 text-base leading-relaxed mb-6 font-inter">
                    Perfect your project with unlimited revisions until
                    you&apos;re 100% satisfied with the result.
                  </p>
                </div>

                {/* Revision Counter Animation */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-zinc-300 text-sm font-inter">
                      Revisions Made
                    </span>
                    <motion.span
                      className="text-blue-400 font-bold"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    >
                      ∞
                    </motion.span>
                  </div>
                  <div className="space-y-2 font-inter">
                    {[1, 2, 3].map((_, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center space-x-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
                      >
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-zinc-400 text-sm">
                          Revision {index + 1} completed
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Best Modern Web App */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-white/10 backdrop-blur-xl border border-white/15 p-8 rounded-3xl shadow-2xl h-full">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 bg-gradient-to-br from-gray-300 to-gray-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                    Efficient
                  </Badge>
                </div>

                <div>
                  <h3 className="text-white text-2xl font-semibold mb-4">
                    Best Modern Web App
                  </h3>
                  <p className="text-zinc-400 text-base leading-relaxed mb-6 font-inter">
                    Cutting-edge technology and modern design principles for
                    exceptional user experiences.
                  </p>
                </div>

                {/* Quality Metrics */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                  <div className="space-y-4 font-inter">
                    {[
                      {
                        label: "Performance",
                        value: 98,
                        color: "bg-gray-300",
                      },
                      {
                        label: "Design Quality",
                        value: 95,
                        color: "bg-gray-300",
                      },
                      {
                        label: "User Experience",
                        value: 99,
                        color: "bg-blue-500",
                      },
                    ].map((metric, index) => (
                      <div key={metric.label} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-zinc-300">{metric.label}</span>
                          <motion.span
                            className="text-white font-semibold"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.5,
                              delay: 1 + index * 0.2,
                            }}
                          >
                            {metric.value}%
                          </motion.span>
                        </div>
                        <div className="w-full bg-zinc-700 rounded-full h-2">
                          <motion.div
                            className={`h-2 rounded-full ${metric.color}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${metric.value}%` }}
                            transition={{ duration: 1, delay: 1 + index * 0.2 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Deliver On Time */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="bg-white/10 backdrop-blur-xl border border-white/15 p-8 rounded-3xl shadow-2xl h-full">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 bg-gradient-to-br from-gray-300 to-gray-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                    On Time
                  </Badge>
                </div>

                <div>
                  <h3 className="text-white text-2xl font-semibold mb-4">
                    Deliver On Time
                  </h3>
                  <p className="text-zinc-400 text-base leading-relaxed mb-6 font-inter">
                    Reliable delivery schedules with 99% on-time completion
                    rate. Your deadlines are our priority.
                  </p>
                </div>

                {/* Timeline */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                  <div className="space-y-4 font-inter">
                    {[
                      {
                        phase: "Planning",
                        status: "completed",
                        day: "Day 1",
                      },
                      {
                        phase: "Development",
                        status: "completed",
                        day: "Day 2-5",
                      },
                      { phase: "Testing", status: "current", day: "Day 6-7" },
                      { phase: "Delivery", status: "upcoming", day: "Day 8" },
                    ].map((item, index) => (
                      <motion.div
                        key={item.phase}
                        className="flex items-center space-x-4"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      >
                        <div
                          className={`w-3 h-3 rounded-full ${
                            item.status === "completed"
                              ? "bg-green-500"
                              : item.status === "current"
                              ? "bg-blue-500 animate-pulse"
                              : "bg-zinc-600"
                          }`}
                        />
                        <div className="flex-1 flex justify-between items-center ">
                          <span
                            className={`text-sm ${
                              item.status === "completed"
                                ? "text-green-400"
                                : "text-zinc-300"
                            }`}
                          >
                            {item.phase}
                          </span>
                          <span className="text-zinc-500 text-xs">
                            {item.day}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Success Rate */}
                <div className="flex items-center justify-center space-x-2 bg-green-500/10 rounded-xl p-3 font-inter">
                  <Star className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-semibold">
                    99% On-Time Delivery
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
