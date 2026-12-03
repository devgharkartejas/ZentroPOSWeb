import React from 'react';
import { Phone, Mail, UtensilsCrossed, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { navigate } from '../utils/router';

export default function SiteFooter() {
  return (
    <footer className="bg-[#124b39] text-[#dce8dd] border-t border-[#2c6450] mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 text-white font-bold text-base">
            <span className="w-9 h-9 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center">
              <UtensilsCrossed className="w-4 h-4" />
            </span>
            <div>
              <span className="block leading-none">
                Dine<span className="text-[#ffc188]">Stack</span>
              </span>
              <span className="text-[10px] text-[#dce8dd]/75 font-medium">Cloud Restaurant POS</span>
            </div>
          </div>
          <p className="text-[#dce8dd]/85 leading-relaxed">
            All-in-one restaurant billing, Captain table ordering, Kitchen Display (KDS), inventory control, and owner analytics.
          </p>
        </div>

        {/* Company & Product */}
        <div className="space-y-2.5">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Platform</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Home', to: '/' },
              { label: 'Features', to: '/#features' },
              { label: 'Outlets', to: '/#outlets' },
              { label: 'Pricing', to: '/pricing' },
              { label: 'About Us', to: '/#about' },
              { label: 'Book Demo', to: '/#contact' },
            ].map((l) => (
              <button
                key={l.label}
                onClick={() => {
                  if (l.to.startsWith('/#')) {
                    const id = l.to.slice(2);
                    if (window.location.pathname !== '/') {
                      navigate('/');
                      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
                    } else {
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                    }
                  } else {
                    navigate(l.to);
                  }
                }}
                className="text-left text-[#dce8dd] hover:text-[#ffc188] transition cursor-pointer"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div className="space-y-2.5">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Legal &amp; Security</p>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => navigate('/terms')}
              className="text-left text-[#dce8dd] hover:text-[#ffc188] transition cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              onClick={() => navigate('/privacy')}
              className="text-left text-[#dce8dd] hover:text-[#ffc188] transition cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="inline-flex items-center gap-1.5 text-[#bdde7f] text-[11px] pt-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Private Trial Environment
            </span>
          </div>
        </div>

        {/* Contact Us */}
        <div className="space-y-2.5">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Sales &amp; Demo Desk</p>
          <p className="flex items-start gap-2">
            <Phone className="w-3.5 h-3.5 text-[#ffc188] shrink-0 mt-0.5" />
            <span className="grid gap-1">
              {CONTACT_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`https://wa.me/91${phone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#ffc188] transition"
                >
                  WhatsApp: +91 {phone}
                </a>
              ))}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-[#ffc188] shrink-0" />
            <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#ffc188] text-white transition">
              {CONTACT_INFO.email}
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#0e3c2d] px-4 sm:px-8 py-3.5 text-[11px] text-[#dce8dd]/80 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} DineOne POS. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/terms')} className="hover:text-white cursor-pointer">
              Terms
            </button>
            <button onClick={() => navigate('/privacy')} className="hover:text-white cursor-pointer">
              Privacy
            </button>
            <span>Cloud Restaurant Management</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
