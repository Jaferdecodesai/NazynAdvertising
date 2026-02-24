import React from 'react';

export function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-midnight-blue-950 font-sans text-slate-900 dark:text-slate-100 antialiased">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden hero-mesh">
        <div className="max-w-5xl mx-auto px-6 py-24 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter">
            <span className="block text-white font-bold">Every signage solution,</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-900 font-bold text-5xl md:text-7xl mt-2">One Partner.</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl leading-relaxed">
            UAE's all-in-one signage partner for <span className="font-bold text-slate-300">Property Developers and Builders</span>
          </p>
          <div className="max-w-5xl mx-auto space-y-6">
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              From Site Hoardings to Door Nameplates, we take care of your entire advertising & signage needs<br className="hidden md:block"/>
              so you can focus on <span className="font-bold text-white">Building & not Managing Vendors</span>
            </p>
            <div className="pt-8">
              <button className="bg-bright-indigo-500 hover:bg-bright-indigo-500/90 text-white px-10 py-5 rounded-xl font-black text-lg tracking-wider transition-all shadow-2xl hover:translate-y-[-2px] active:translate-y-[1px]">
                EXPLORE OUR SOLUTIONS
              </button>
            </div>
          </div>
        </div>
        {/* Decorative abstract element */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 80%)' }}></div>
      </section>

      {/* Center Section: The Struggle */}
      <section className="bg-gradient-to-b from-indigo-100 via-purple-100 to-pink-100 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-slate-900 text-4xl md:text-5xl font-black tracking-tighter mb-4">THE STRUGGLE</h2>
            <div className="w-24 h-1.5 bg-bright-indigo-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-slate-900 backdrop-blur-lg p-10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/10 flex flex-col items-center text-center transform hover:scale-[1.02] transition-transform duration-300">
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 relative z-10">
                  <span className="material-symbols-outlined text-3xl font-bold text-white">Delays & Bottlenecks</span>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Coordinating between ten different signage vendors often leads to scheduling nightmares and missed milestones.
              </p>
            </div>
            {/* Card 2 */}
            <div className="bg-slate-900 backdrop-blur-lg p-10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/10 flex flex-col items-center text-center transform hover:scale-[1.02] transition-transform duration-300">
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 relative z-10">
                  <span className="material-symbols-outlined text-3xl font-bold text-white">Budget Overruns</span>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Hidden costs and fragmented invoicing make it nearly impossible for developers to track total signage expenditure.
              </p>
            </div>
            {/* Card 3 */}
            <div className="bg-slate-900 backdrop-blur-lg p-10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/10 flex flex-col items-center text-center transform hover:scale-[1.02] transition-transform duration-300">
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 relative z-10">
                  <span className="material-symbols-outlined text-3xl font-bold text-white">Compliance Failures</span>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Failing to meet stringent UAE regulatory standards leads to costly fines and project completion delays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-bright-indigo-500 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-white text-3xl md:text-4xl font-black mb-8">Ready to consolidate your project's advertising?</h2>
          <button className="bg-white text-bright-indigo-500 px-12 py-5 rounded-xl font-black text-lg tracking-wider hover:bg-slate-50 transition-colors shadow-xl">
            REQUEST A CONSULTATION
          </button>
        </div>
      </section>
    </div>
  );
}
