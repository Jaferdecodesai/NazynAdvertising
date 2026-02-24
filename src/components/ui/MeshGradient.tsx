import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface MeshGradientProps {
  colors: string[];
  className?: string;
  children?: React.ReactNode;
}

export function MeshGradient({ colors, className, children }: MeshGradientProps) {
  // We expect exactly 6 colors for the optimal effect, but will handle fewer/more gracefully.
  // The layout is roughly:
  // Top Left, Top Right
  // Center Left, Center Right
  // Bottom Left, Bottom Right

  const blobVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.6, 0.8, 0.6],
      transition: {
        duration: 8,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className={cn("relative w-full overflow-hidden bg-midnight-blue-950", className)}>
      <div className="absolute inset-0 z-0 opacity-80 blur-3xl saturate-150">
        {/* Top Left */}
        <motion.div
          variants={blobVariants}
          animate="animate"
          className="absolute -top-1/4 -left-1/4 h-3/4 w-3/4 rounded-full mix-blend-screen filter blur-[100px]"
          style={{ backgroundColor: colors[0] }}
        />
        {/* Top Right */}
        <motion.div
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 2 }}
          className="absolute -top-1/4 -right-1/4 h-3/4 w-3/4 rounded-full mix-blend-screen filter blur-[100px]"
          style={{ backgroundColor: colors[1] }}
        />
        {/* Center Left */}
        <motion.div
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 4 }}
          className="absolute top-1/4 -left-1/4 h-3/4 w-3/4 rounded-full mix-blend-screen filter blur-[100px]"
          style={{ backgroundColor: colors[2] }}
        />
        {/* Center Right */}
        <motion.div
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 1 }}
          className="absolute top-1/4 -right-1/4 h-3/4 w-3/4 rounded-full mix-blend-screen filter blur-[100px]"
          style={{ backgroundColor: colors[3] }}
        />
        {/* Bottom Left */}
        <motion.div
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 3 }}
          className="absolute -bottom-1/4 -left-1/4 h-3/4 w-3/4 rounded-full mix-blend-screen filter blur-[100px]"
          style={{ backgroundColor: colors[4] }}
        />
        {/* Bottom Right */}
        <motion.div
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 5 }}
          className="absolute -bottom-1/4 -right-1/4 h-3/4 w-3/4 rounded-full mix-blend-screen filter blur-[100px]"
          style={{ backgroundColor: colors[5] }}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}
