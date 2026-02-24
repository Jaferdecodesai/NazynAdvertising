import React from 'react';
import { Link } from 'react-router-dom';
import { Paintbrush } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-midnight-blue-950 pt-24 pb-12 border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div className="bg-gradient-to-br from-indigo-600 to-blue-600 w-8 h-8 rounded-lg shadow-lg flex items-center justify-center transform group-hover:rotate-3 transition-transform">
                <Paintbrush className="text-white h-4 w-4" />
              </div>
              <div className="flex flex-col leading-none items-center">
                <span className="text-white font-black text-xl tracking-tight">NAZYN</span>
                <span className="text-white/70 text-[8px] italic font-light tracking-[0.2em] uppercase">Advertising</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              The ultimate partner for UAE developers, providing comprehensive, end-to-end signage solutions from site hoardings to interior finishing.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-bright-indigo-500 transition-colors" href="#">
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/services" className="hover:text-bright-indigo-500 transition-colors">Services Overview</Link></li>
              <li><Link to="/projects" className="hover:text-bright-indigo-500 transition-colors">Our Portfolio</Link></li>
              <li><Link to="/why-nazign" className="hover:text-bright-indigo-500 transition-colors">Compliance Guide</Link></li>
              <li><Link to="/contact" className="hover:text-bright-indigo-500 transition-colors">Developer Portal</Link></li>
            </ul>
          </div>

          {/* Expertise */}
          <div>
            <h4 className="text-white font-bold mb-6">Expertise</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/services" className="hover:text-bright-indigo-500 transition-colors">Site Hoardings</Link></li>
              <li><Link to="/services" className="hover:text-bright-indigo-500 transition-colors">Wayfinding Systems</Link></li>
              <li><Link to="/services" className="hover:text-bright-indigo-500 transition-colors">Luxury Door Plates</Link></li>
              <li><Link to="/services" className="hover:text-bright-indigo-500 transition-colors">Digital Displays</Link></li>
            </ul>
          </div>

          {/* Badges - Removed as per request */}

        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-xs">© Copyright 2026 NAZYN Advertising. All rights reserved.</p>
          <div className="flex gap-8 text-white/30 text-xs">
            <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-white transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
