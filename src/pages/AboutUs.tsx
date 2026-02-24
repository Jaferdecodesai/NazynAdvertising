import React from 'react';
import { UserCheck, Shield, Zap } from 'lucide-react';

export function AboutUs() {
  return (
    <div className="bg-[#f6f6f8] dark:bg-[#08061d] font-sans text-slate-900 dark:text-slate-100 selection:bg-[#4733cc] selection:text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-60"
          style={{
            backgroundColor: '#08061d',
            backgroundImage: `
              radial-gradient(at 0% 0%, #a587de 0px, transparent 50%),
              radial-gradient(at 50% 0%, #b079b9 0px, transparent 50%),
              radial-gradient(at 100% 0%, #4733cc 0px, transparent 50%),
              radial-gradient(at 0% 100%, #161254 0px, transparent 50%),
              radial-gradient(at 100% 100%, #2c23a9 0px, transparent 50%)
            `
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#08061d]/50 to-[#08061d]"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4733cc]/20 border border-[#4733cc]/30 text-white text-xs font-bold uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4733cc] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4733cc]"></span>
            </span>
            The NAZYN Standard
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-8 max-w-4xl mx-auto">
            Engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a587de] to-[#b079b9]">Procurement Efficiency.</span>
          </h1>
          <p className="text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-12">
            Simplifying complex branding projects through UAE-based manufacturing and regulatory expertise. We speak the language of logistics and compliance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-[#4733cc] text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform">
              Discuss Your Project
            </button>
            <button className="w-full sm:w-auto text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors" style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              View Technical Specs
            </button>
          </div>
        </div>
      </section>

           {/* Center Section: Our Unfair Advantages */}
      <section className="bg-gradient-to-b from-purple-700 to-pink-400 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-slate-900 text-4xl md:text-5xl font-black tracking-tighter mb-4">Our Unfair Advantages</h2>
            <div className="w-24 h-1.5 bg-bright-indigo-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-slate-900 backdrop-blur-lg p-10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/10 flex flex-col items-center text-center transform hover:scale-[1.02] transition-transform duration-300">
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 relative z-10">
                  <UserCheck className="text-white w-8 h-8" />
                </div>
              </div>
              <h3 className="text-xl font-black text-white mb-4">Single-Vendor Convenience</h3>
              <p className="text-slate-300 leading-relaxed">
               One dedicated Project Manager, one LPO for your entire branding lifecycle, reducing administrative overhead by up to 40%.
              </p>
            </div>
            {/* Card 2 */}
            <div className="bg-slate-900 backdrop-blur-lg p-10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/10 flex flex-col items-center text-center transform hover:scale-[1.02] transition-transform duration-300">
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 relative z-10">
                  <Shield className="text-white w-8 h-8" />
                </div>
              </div>
              <h3 className="text-xl font-black text-white mb-4">Uncompromising Durability</h3>
              <p className="text-slate-300 leading-relaxed">
               Premium materials engineered specifically to withstand the harsh UAE climate, intense sun, and coastal humidity.
              </p>
            </div>
            {/* Card 3 */}
            <div className="bg-slate-900 backdrop-blur-lg p-10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/10 flex flex-col items-center text-center transform hover:scale-[1.02] transition-transform duration-300">
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 relative z-10">
                  <Zap className="text-white w-8 h-8" />
                </div>
              </div>
              <h3 className="text-xl font-black text-white mb-4">Speed & Regulatory Agility</h3>
              <p className="text-slate-300 leading-relaxed">
               Fast-tracked manufacturing in our UAE facilities. Deep knowledge of Dubai building codes ensures zero inspection failures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project CTA Section */}
      <section className="py-24 bg-gradient-to-b from-[#08061d] to-[#161254] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#4733cc]/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">Ready to streamline your procurement?</h2>
          <p className="text-xl text-slate-300 mb-10">Experience the NAZYN advantage on your next large-scale branding project. Let's build something enduring together.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-[#4733cc] hover:bg-[#4733cc]/90 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-[#4733cc]/20">
              Contact Our Team
            </button>
            <div className="flex items-center text-slate-300">
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
