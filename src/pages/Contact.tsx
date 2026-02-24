import React from 'react';
import { MeshGradient } from '@/components/ui/MeshGradient';
import { Button } from '@/components/ui/Button';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, UploadCloud, FileText } from 'lucide-react';

export function Contact() {
  const heroColors = [
    '#c3afe9', // Top Left: Slate-Blue-200
    '#c49bca', // Top Right: Amethyst-Smoke-300
    '#4733cc', // Center Left: Bright-Indigo-500
    '#211a7f', // Center Right: Vivid-Royal-700
    '#161254', // Bottom Left: Midnight-Blue-800
    '#08061d', // Bottom Right: Midnight-Blue-950
  ];

  return (
    <div className="min-h-screen bg-midnight-blue-950">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-32">
        <MeshGradient colors={heroColors} className="absolute inset-0 h-full w-full opacity-70" />
        
        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white space-y-12"
          >
            <div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-700">Let’s Build</span><br />Something Iconic.
              </h1>
              <p className="text-xl text-white/80 font-light max-w-lg leading-relaxed">
                Send us your Bill of Quantities (BOQ) or project specifications. Our commercial team will provide a consolidated proposal within 48 hours.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 group-hover:bg-bright-indigo-500 transition-colors">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-wider text-white/60 mb-1">Headquarters</h3>
                  <p className="text-2xl font-medium">Dubai, UAE</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 group-hover:bg-bright-indigo-500 transition-colors">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-wider text-white/60 mb-1">Phone</h3>
                  <p className="text-2xl font-medium">+971 50 2623855</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 group-hover:bg-bright-indigo-500 transition-colors">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-wider text-white/60 mb-1">Email</h3>
                  <p className="text-2xl font-medium">contact@nazyn.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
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
                  <label className="text-sm font-bold uppercase tracking-wider text-white/60">Company Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bright-indigo-500 focus:ring-1 focus:ring-bright-indigo-500 transition-all placeholder:text-white/20" placeholder="Acme Developers" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-white/60">Your Role</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bright-indigo-500 focus:ring-1 focus:ring-bright-indigo-500 transition-all placeholder:text-white/20" placeholder="Project Manager" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-white/60">Project Scale</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bright-indigo-500 focus:ring-1 focus:ring-bright-indigo-500 transition-all appearance-none">
                    <option className="bg-midnight-blue-950">Select Scale...</option>
                    <option className="bg-midnight-blue-950">Single Tower</option>
                    <option className="bg-midnight-blue-950">Multi-Building Complex</option>
                    <option className="bg-midnight-blue-950">Master Community</option>
                    <option className="bg-midnight-blue-950">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-white/60">Message / Details</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bright-indigo-500 focus:ring-1 focus:ring-bright-indigo-500 transition-all placeholder:text-white/20 resize-none" placeholder="Tell us about your project requirements..." />
              </div>

              {/* BOQ Upload Zone */}
              <div className="border-2 border-dashed border-bright-indigo-500/50 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-bright-indigo-500/5 transition-colors cursor-pointer group">
                <div className="h-12 w-12 rounded-full bg-bright-indigo-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="h-6 w-6 text-bright-indigo-400" />
                </div>
                <h4 className="text-white font-bold mb-1">Upload BOQ / CAD Drawings</h4>
                <p className="text-white/40 text-sm">Drag & drop or click to browse (PDF, Excel)</p>
              </div>

              <Button className="w-full justify-center mt-4">Submit Project Details</Button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
