import React from "react";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

function Container({ children, className = "", size = "lg" }: ContainerProps) {
  const sizeStyles = {
    sm: "max-w-3xl",
    md: "max-w-4xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
    full: "max-w-full",
  };

  return (
    <div className={`container mx-auto px-4 ${sizeStyles[size]} ${className}`}>
      {children}
    </div>
  );
}

export default Container;
