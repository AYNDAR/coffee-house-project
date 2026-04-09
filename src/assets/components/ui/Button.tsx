import React from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "rounded-lg font-semibold transition-all duration-300 inline-flex items-center justify-center";

  const variants = {
    primary: "bg-[#8B4513] text-white hover:bg-[#5b2d1f] hover:scale-105",
    secondary: "bg-white text-[#8B4513] hover:bg-gray-100 hover:scale-105",
    outline:
      "border-2 border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white hover:scale-105",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
