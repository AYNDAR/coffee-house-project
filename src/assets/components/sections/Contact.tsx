// src/assets/components/sections/Contact.tsx
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import Button from "../ui/Button";
import Card from "../ui/Card";

function Contact() {
  return (
    <section className="bg-white text-gray-800 py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-6 text-[#5b2d1f]"
        >
          Contact Us:
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-xl text-center text-gray-600 mb-12"
        >
          We'd Love to Hear from You!
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center text-gray-600 mb-12"
        >
          Have a question about our products, your order, or anything else?
          Reach out to us below:
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card
            padding="lg"
            className="text-center border border-gray-100 shadow-sm"
          >
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-[#8B4513]" />
            </div>
            <h3 className="font-semibold mb-2 text-[#5b2d1f]">Email</h3>
            <a
              href="mailto:support@coffeetime.com"
              className="text-gray-600 hover:text-[#8B4513] transition"
            >
              support@coffeetime.com
            </a>
          </Card>

          <Card
            padding="lg"
            className="text-center border border-gray-100 shadow-sm"
          >
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-[#8B4513]" />
            </div>
            <h3 className="font-semibold mb-2 text-[#5b2d1f]">Phone</h3>
            <a
              href="tel:1-800-123-4567"
              className="text-gray-600 hover:text-[#8B4513] transition"
            >
              1-800-123-4567
            </a>
          </Card>

          <Card
            padding="lg"
            className="text-center border border-gray-100 shadow-sm"
          >
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-[#8B4513]" />
            </div>
            <h3 className="font-semibold mb-2 text-[#5b2d1f]">Location</h3>
            <p className="text-gray-600">
              123 Coffee Street
              <br />
              Brewtown, USA
            </p>
          </Card>
        </div>

        <Card padding="lg" className="border border-gray-100 shadow-sm">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-[#8B4513] focus:ring-1 focus:ring-[#8B4513] transition text-gray-800"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-[#8B4513] focus:ring-1 focus:ring-[#8B4513] transition text-gray-800"
              />
            </div>
            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-[#8B4513] focus:ring-1 focus:ring-[#8B4513] transition text-gray-800"
            ></textarea>
            <Button variant="primary" className="w-full">
              Send Message
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}

export default Contact;
