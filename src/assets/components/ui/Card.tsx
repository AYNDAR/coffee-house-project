import React from "react";
import { ReactNode } from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
  onClick?: () => void;
}

function Card({
  children,
  className = "",
  padding = "md",
  hover = false,
  onClick,
}: CardProps) {
  const paddingStyles = {
    none: "p-0",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  const baseStyles = "bg-white/10 backdrop-blur-sm rounded-lg";
  const hoverStyles = hover
    ? "hover:scale-105 transition-all duration-300 cursor-pointer"
    : "";

  return (
    <motion.div
      whileHover={hover ? { y: -5 } : {}}
      className={`${baseStyles} ${paddingStyles[padding]} ${hoverStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

export default Card;
