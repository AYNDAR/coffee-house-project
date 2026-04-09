import React from "react";
import { motion } from "framer-motion";
import { testimonials } from "../../../data/coffeeData";
import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="bg-white text-[#2c1810] py-24">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          What Our Customers Say:
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#f9f5f0] p-8 rounded-lg relative"
            >
              {/* Quote mark */}
              <div className="text-6xl text-[#8B4513]/20 absolute -top-4 left-4">
                "
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 relative z-10">
                {testimonial.quote}
              </p>

              {/* Author */}
              <p className="font-semibold text-[#8B4513]">
                — {testimonial.author}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
