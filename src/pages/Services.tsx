import React from 'react';
import { MeshGradient } from '@/components/ui/MeshGradient';
import { GlassCard } from '@/components/ui/GlassCard';

export function Services() {
  const heroColors = [
    '#c3afe9', // Top Left: Slate-Blue-200
    '#c49bca', // Top Right: Amethyst-Smoke-300
    '#4733cc', // Center Left: Bright-Indigo-500
    '#211a7f', // Center Right: Vivid-Royal-700
    '#161254', // Bottom Left: Midnight-Blue-800
    '#08061d', // Bottom Right: Midnight-Blue-950
  ];

  const phases = [
    {
      phase: "Phase 1",
      title: "Pre-Construction & Project Launch",
      items: [
        "Project launch billboards",
        "Fence graphics with building visuals",
        "Developer + contractor project information board",
        "Temporary site office branding",
        "Municipality approval boards",
        "Consultant / contractor display panels",
        "Building permit boards"
      ]
    },
    {
      phase: "Phase 2",
      title: "Active Construction Stage",
      items: [
        "PPE requirement boards",
        "Danger / warning signs",
        "Fire extinguisher markers",
        "Emergency exits",
        "Assembly point signage",
        "Wayfinding signages",
        "Temporary floor numbers",
        "Lift lobby direction boards",
        "Staircase ID signs",
        "Material storage labels"
      ]
    },
    {
      phase: "Phase 3",
      title: "Interior Fit-Out",
      subtitle: "Core Building Identity",
      items: [
        "Main lobby building name signage",
        "Floor directories",
        "Lift lobby panels",
        "Staircase floor numbers",
        "Unit Identification signages",
        "Apartment / office door plates",
        "Room numbers"
      ],
      materials: [
        "Acrylic + UV print",
        "Stainless steel etched plates",
        "Backlit acrylic",
        "Laser-cut aluminum"
      ]
    },
    {
      phase: "Phase 4",
      title: "External Branding + Illumination",
      subtitle: "Exterior Identity",
      items: [
        "Illuminated tower name",
        "Podium directional boards",
        "Parking entrance signage",
        "Developer logo signage",
        "Parking",
        "Basement level numbers",
        "Bay markings",
        "Direction arrows"
      ]
    },
    {
      phase: "Phase 5",
      title: "Handover + Tenant Branding",
      items: [
        "Tenant door plates",
        "Reception logos",
        "Glass frosting / vinyl",
        "Retail fascia signs",
        "Final building directories"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-midnight-blue-950 font-sans text-slate-100 antialiased">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden py-24">
        <MeshGradient colors={heroColors} className="absolute inset-0 h-full w-full opacity-60" />
        <div className="relative z-10 max-w-5xl px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight mb-6">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500 mb-2">End-to-End Signage solution,</span>
            <span className="block text-white">Phase-by-phase,</span>
            <span className="block text-white">from empty plot to handover</span>
          </h1>
        </div>
      </section>

      {/* Phases Section */}
      <section className="py-24 px-6 bg-midnight-blue-950 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-8">
            {phases.map((phase, index) => (
              <div key={index} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] flex">
                <GlassCard className="p-8 flex flex-col items-center text-center h-full w-full hover:border-indigo-500/50 transition-colors duration-300">
                  <div className="mb-6">
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500 font-bold text-lg uppercase tracking-widest mb-2">
                      {phase.phase}
                    </span>
                    <h3 className="text-2xl font-black text-white leading-tight">
                      {phase.title}
                    </h3>
                    {phase.subtitle && (
                      <p className="text-indigo-300 font-medium mt-2">{phase.subtitle}</p>
                    )}
                  </div>
                  
                  <div className="w-12 h-1 bg-indigo-500/30 rounded-full mb-8"></div>

                  <ul className="space-y-3 text-slate-300 w-full flex-grow">
                    {phase.items.map((item, i) => (
                      <li key={i} className="flex items-center justify-center gap-2">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full flex-shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {phase.materials && (
                    <div className="mt-8 pt-6 border-t border-white/10 w-full">
                      <p className="text-sm font-bold text-white/60 uppercase tracking-wider mb-3">Materials Commonly Used:</p>
                      <ul className="space-y-2 text-sm text-slate-400">
                        {phase.materials.map((material, i) => (
                          <li key={i}>{material}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
