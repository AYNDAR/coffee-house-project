// src/assets/components/sections/BestSellers.tsx
import React from "react";
import { motion } from "framer-motion";
import { coffeeData } from "../../../data/coffeeData";
import { useCart } from "../../../hooks/useCart";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { ShoppingCart } from "lucide-react";

function BestSellers() {
  const { addToCart } = useCart();
  const bestSellers = coffeeData.filter((coffee) => coffee.isBestSeller);

  return (
    <section className="bg-white text-gray-800 py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#5b2d1f]">
            - Best Sellers -
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular blends that are loved by coffee
            enthusiasts worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((coffee, index) => (
            <motion.div
              key={coffee.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card
                padding="none"
                hover
                className="bg-white shadow-lg border border-gray-100"
              >
                {/* Image */}
                <div className="h-56 overflow-hidden rounded-t-lg">
                  <img
                    src={coffee.image}
                    alt={coffee.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-[#5b2d1f]">
                    {coffee.name}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {coffee.description}
                  </p>

                  {coffee.bestFor && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {coffee.bestFor.map((item, i) => (
                        <span
                          key={i}
                          className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <span className="text-2xl font-bold text-[#8B4513]">
                        ${coffee.price}
                      </span>
                      <span className="text-gray-500 text-sm ml-1">/12 oz</span>
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => addToCart(coffee)}
                      className="flex items-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
