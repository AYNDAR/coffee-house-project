// src/components/layout/Header.tsx
import { useCart } from "../../../hooks/useCart";
import { motion } from "framer-motion";

export default function Header() {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();

  return (
    <header className="bg-[#5b2d1f] text-white py-4 sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Coffee Time</h1>

        <nav className="flex items-center gap-6">
          <a href="/" className="hover:text-white/80 transition">
            Home
          </a>
          <a href="/menu" className="hover:text-white/80 transition">
            Menu
          </a>
          <a href="/about" className="hover:text-white/80 transition">
            About
          </a>
          <a href="/blog" className="hover:text-white/80 transition">
            Blog
          </a>

          {/* Cart Icon with Counter */}
          <a href="/cart" className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>

            {itemCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
              >
                {itemCount}
              </motion.span>
            )}
          </a>
        </nav>
      </div>
    </header>
  );
}
