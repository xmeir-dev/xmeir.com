"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ToolItem {
  id: number;
  name: string;
  icon: React.ComponentType<any>;
}

interface ToolAvatarGroupProps {
  items: ToolItem[];
  className?: string;
  maxVisible?: number;
  size?: "sm" | "md" | "lg";
}

// Individual Tool Avatar Component
const ToolAvatar = ({
  item,
  index,
  totalItems,
  size,
  isHovered,
  onHover,
  onLeave,
}: {
  item: ToolItem;
  index: number;
  totalItems: number;
  size: "sm" | "md" | "lg";
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) => {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8", 
    lg: "h-10 w-10",
  };

  const IconComponent = item.icon;

  return (
    <div
      className="relative group flex items-center justify-center"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{
        marginLeft: index === 0 ? 0 : "-0.5rem",
        zIndex: totalItems - index,
      }}
    >
      <AnimatePresence mode="popLayout">
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute -top-12 whitespace-nowrap flex text-xs flex-col items-center justify-center rounded-xl bg-white z-50 shadow-lg px-3 py-2 border min-w-max"
          >
            <div className="font-bold text-gray-900 relative z-30 text-sm text-center">
              {item.name}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        whileHover={{ scale: 1.05, zIndex: 100 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative"
        data-testid={`tool-${index}`}
      >
        <div
          className={cn(
            "bg-white rounded-full p-2 flex items-center justify-center border-2 border-gray-300 transition duration-300",
            sizeClasses[size]
          )}
        >
          <IconComponent className="w-full h-full text-black" />
        </div>
      </motion.div>
    </div>
  );
};

const ToolAvatarGroup = ({
  items,
  className,
  maxVisible = 5,
  size = "lg",
}: ToolAvatarGroupProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const visibleItems = items.slice(0, maxVisible);
  const remainingCount = items.length - maxVisible;

  return (
    <div className={cn("flex items-center justify-center", className)}>
      {visibleItems.map((item, index) => (
        <ToolAvatar
          key={item.id}
          item={item}
          index={index}
          totalItems={visibleItems.length}
          size={size}
          isHovered={hoveredIndex === item.id}
          onHover={() => setHoveredIndex(item.id)}
          onLeave={() => setHoveredIndex(null)}
        />
      ))}

      {remainingCount > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "flex items-center justify-center rounded-full border-2 border-gray-300 bg-white text-black font-medium",
            size === "sm"
              ? "h-6 w-6"
              : size === "md"
              ? "h-8 w-8"
              : "h-10 w-10",
            "ml-[-0.5rem]"
          )}
        >
          +{remainingCount}
        </motion.div>
      )}
    </div>
  );
};

export default ToolAvatarGroup;