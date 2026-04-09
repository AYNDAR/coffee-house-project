// src/assets/components/sections/Blog.tsx
import React from "react";
import { motion } from "framer-motion";
import { blogPosts } from "../../../data/coffeeData";
import { ArrowRight } from "lucide-react";

function Blog() {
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
          Read Our Latest Blog
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-100"
            >
              <div className="h-48 bg-linear-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                <span className="text-4xl">📖</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-[#5b2d1f]">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4">{post.description}</p>
                <a
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-[#8B4513] font-semibold hover:gap-2 transition-all"
                >
                  Read More <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;
