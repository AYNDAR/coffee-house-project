// src/assets/components/layout/Navigation.tsx
import React, { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <a href="/" className="text-2xl font-bold text-[#5b2d1f]">
            Coffee<span className="text-[#8B4513]">Time</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="/" className="text-gray-700 hover:text-[#8B4513]">
              Home
            </a>
            <a href="/menu" className="text-gray-700 hover:text-[#8B4513]">
              Menu
            </a>
            <a href="/about" className="text-gray-700 hover:text-[#8B4513]">
              About
            </a>
            <a href="/blog" className="text-gray-700 hover:text-[#8B4513]">
              Blog
            </a>
            <a href="/contact" className="text-gray-700 hover:text-[#8B4513]">
              Contact
            </a>
            <a href="/cart" className="relative">
              <ShoppingCart className="w-5 h-5 text-gray-700" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3">
              <a href="/" className="text-gray-700 hover:text-[#8B4513] py-2">
                Home
              </a>
              <a
                href="/menu"
                className="text-gray-700 hover:text-[#8B4513] py-2"
              >
                Menu
              </a>
              <a
                href="/about"
                className="text-gray-700 hover:text-[#8B4513] py-2"
              >
                About
              </a>
              <a
                href="/blog"
                className="text-gray-700 hover:text-[#8B4513] py-2"
              >
                Blog
              </a>
              <a
                href="/contact"
                className="text-gray-700 hover:text-[#8B4513] py-2"
              >
                Contact
              </a>
              <a
                href="/cart"
                className="text-gray-700 hover:text-[#8B4513] py-2"
              >
                Cart
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navigation;
