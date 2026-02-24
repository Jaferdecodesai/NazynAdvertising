import React from 'react';
import { MeshGradient } from '@/components/ui/MeshGradient';
import { motion } from 'motion/react';

export function Projects() {
  const heroColors = [
    '#ea917b', // Top Left: Almond-Silk-300
    '#d6705c', // Top Right: Seashell-400
    '#bb4454', // Center Left: Old-Rose-500
    '#7d4686', // Center Right: Amethyst-Smoke-600
    '#3f2178', // Bottom Left: Slate-Blue-700
    '#0b092a', // Bottom Right: Midnight-Blue-900
  ];

  // Project images grid (4x4 = 16 images)
  const projectImages = [
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/1.jpg", // Project launch billboards
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/2.jpg", // Fence graphics
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/3.jpg", // Danger / warning signs
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/4.jpg", // Fire extinguisher markers
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/5.jpg", // Emergency exits
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/6.jpg", // Assembly point signage
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/7.jpg", // Wayfinding signages
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/8.jpg", // Temporary floor numbers
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/9.jpg", // Main lobby building name signage
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/10.jpg", // Floor directories
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/11.jpg", // Lift lobby panels
    "https://raw.githubusercontent.com/jafernazeer/Nazign//main/12.jpg", // Staircase floor numbers
  ];

  return (
    <div className="min-h-screen bg-midnight-blue-950">
      <section className="relative py-32 overflow-hidden">
        <MeshGradient colors={heroColors} className="absolute inset-0 h-full w-full opacity-60" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-700 to-orange-900">projects</span>.
            </h1>
            <div className="h-2 w-2 bg-yellow-400 rounded-full mt-4"></div>
            <div className="flex-grow h-1 bg-yellow-400 ml-4 mt-2 rounded-full max-w-md"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {projectImages.map((src, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="aspect-square overflow-hidden rounded-lg bg-white/5 border border-white/10 group cursor-pointer relative"
              >
                <img 
                  src={src} 
                  alt={`Project ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
