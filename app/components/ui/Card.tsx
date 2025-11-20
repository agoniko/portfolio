"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils"; // We need to create this utils file

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card = ({ children, className, onClick }: CardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "glass-panel rounded-3xl p-6 overflow-hidden relative",
        className
      )}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};
