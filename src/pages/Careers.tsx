import React from 'react';
import { MeshGradient } from '@/components/ui/MeshGradient';
import { Button } from '@/components/ui/Button';
import { motion } from 'motion/react';
import { UploadCloud } from 'lucide-react';

export function Careers() {
  const heroColors = [
    '#e26d50', // Top Left: Almond-Silk-400
    '#c96976', // Top Right: Old-Rose-400
    '#9c58a7', // Center Left: Amethyst-Smoke-500
    '#552ca0', // Center Right: Slate-Blue-600
    '#161155', // Bottom Left: Vivid-Royal-800
    '#08061d', // Bottom Right: Midnight-Blue-950
  ];

  return (
    <div className="min-h-screen bg-midnight-blue-950">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-32">
        <MeshGradient colors={heroColors} className="absolute inset-0 h-full w-full opacity-50" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="inline-block py-2 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-bold uppercase tracking-widest text-white mb-6">
              Join Our Team
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight">
              Build Your Career<br />at <span className="font-black tracking-tight text-indigo-600">NAZYN</span>
            </h1>
            <p className="text-xl text-white/80 font-light max-w-2xl mx-auto leading-relaxed">
              We are always looking for talented individuals to join our team. Apply below to be considered for future openings.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-black rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-bright-indigo-500/20 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
              
              <form className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-white/60">Full Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bright-indigo-500 focus:ring-1 focus:ring-bright-indigo-500 transition-all placeholder:text-white/20" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-white/60">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bright-indigo-500 focus:ring-1 focus:ring-bright-indigo-500 transition-all placeholder:text-white/20" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-white/60">Phone Number</label>
                    <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bright-indigo-500 focus:ring-1 focus:ring-bright-indigo-500 transition-all placeholder:text-white/20" placeholder="+971 50 000 0000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-white/60">LinkedIn URL</label>
                    <input type="url" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bright-indigo-500 focus:ring-1 focus:ring-bright-indigo-500 transition-all placeholder:text-white/20" placeholder="https://linkedin.com/in/..." />
                  </div>
                </div>

                {/* CV Upload Zone */}
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-white/60">Upload CV / Portfolio</label>
                  <div className="border-2 border-dashed border-bright-indigo-500/50 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-bright-indigo-500/5 transition-colors cursor-pointer group">
                    <div className="h-12 w-12 rounded-full bg-bright-indigo-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <UploadCloud className="h-6 w-6 text-bright-indigo-400" />
                    </div>
                    <h4 className="text-white font-bold mb-1">Upload Resume (PDF)</h4>
                    <p className="text-white/40 text-sm">Drag & drop or click to browse</p>
                  </div>
                </div>

                <Button className="w-full justify-center mt-4">Submit Application</Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
