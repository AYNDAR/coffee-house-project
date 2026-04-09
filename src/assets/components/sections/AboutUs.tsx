import React from "react";
import { motion } from "framer-motion";

export default function AboutUs() {
  return (
    <section className="bg-white text-[#2c1810] py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-8"
          >
            About Us <span className="text-[#8B4513]">Our Story</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg text-gray-700"
          >
            <p>
              At Coffee Time, we believe that every cup of coffee tells a story.
              From the sun-drenched hills of Ethiopia to the farms in Colombia,
              we source the highest-quality beans from around the globe.
            </p>
            <p>
              Our mission is simple: to provide exceptional coffee experiences
              for every sip. Whether you're a seasoned espresso aficionado or a
              casual coffee drinker, we have a blend that's perfect for you.
            </p>
            <p>
              Our roasting process ensures that each batch is roasted to
              perfection, bringing out the unique flavors and aromas that make
              coffee such an exciting beverage.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <p className="text-2xl font-semibold text-[#8B4513]">
              Coffee Time Team...
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
