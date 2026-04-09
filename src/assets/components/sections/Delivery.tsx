// src/assets/components/sections/Delivery.tsx
import React from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";

function Delivery() {
  return (
    <section className="bg-white text-gray-800 py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#5b2d1f]">
              Coffee Delivered <br />
              to Your Door.
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Join our Coffee Cup and get your favorite blends delivered to your
              door on your schedule. Choose from weekly, daily, or monthly
              options.
            </p>
            <Button variant="primary" size="lg">
              Shop Now
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {[
              { period: "Weekly", discount: "15% off" },
              { period: "Bi-Weekly", discount: "10% off" },
              { period: "Monthly", discount: "5% off" },
            ].map((option, index) => (
              <div
                key={index}
                className="bg-amber-50 rounded-lg p-6 text-center border border-amber-100"
              >
                <h3 className="text-xl font-bold mb-2 text-[#5b2d1f]">
                  {option.period}
                </h3>
                <p className="text-[#8B4513] font-semibold">
                  {option.discount}
                </p>
                <p className="text-sm text-gray-500 mt-2">Free shipping</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Delivery;
