// src/assets/components/sections/WhyChooseUs.tsx
import React from "react";
import { motion } from "framer-motion";
import { Leaf, Flame, Award } from "lucide-react";

const reasons = [
  {
    icon: Leaf,
    title: "Sustainability Sourced",
    description:
      "We partner with farmers who use ethical, sustainable farming practices.",
  },
  {
    icon: Flame,
    title: "Freshly Roasted",
    description:
      "Our beans are roasted in small batches to ensure maximum freshness and flavor.",
  },
  {
    icon: Award,
    title: "Expertly Crafted",
    description:
      "Each blend is designed to highlight the best qualities of the beans.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-white text-gray-800 py-24">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#5b2d1f]"
        >
          Why Choose Us?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-lg border border-gray-100 shadow-sm"
            >
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <reason.icon className="w-10 h-10 text-[#8B4513]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#5b2d1f]">
                {reason.title}
              </h3>
              <p className="text-gray-600">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
