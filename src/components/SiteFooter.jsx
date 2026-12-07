import React from 'react';
import { Phone, Mail, UtensilsCrossed, ShieldCheck, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { navigate } from '../utils/router';
import { trackLeadSilently } from '../utils/leadTracker';

export default function SiteFooter() {
  const scrollToSection = (id) => {
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#124b39] text-[#dce8dd] border-t border-[#2c6450] mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-12 gap-8 text-xs">
        {/* Brand & Value */}
        <div className="lg:col-span-4 space-y-3.5">
          <div className="flex items-center gap-2.5 text-white font-bold text-lg">
            <span className="w-10 h-10 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center shadow-xs shrink-0">
              <UtensilsCrossed className="w-5 h-5" />
            </span>
            <div>
              <span className="block leading-none tracking-tight">
                Zentro<span className="text-[#ffc188]">POS</span>
              </span>
              <span className="text-[11px] text-[#dce8dd]/80 font-medium">A Zentro Product · Cloud Restaurant POS</span>
            </div>
          </div>
          <p className="text-[#dce8dd]/85 leading-relaxed max-w-sm">
            All-in-one restaurant billing, Captain table ordering, Kitchen Display (KDS), AC/Family section control,
            thermal printing, and owner analytics—built for Indian hospitality.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-[#f1f8db] font-semibold">
            <Clock className="w-3.5 h-3.5 text-[#ffc188]" />
            <span>Support: {CONTACT_INFO.supportHours}</span>
          </div>
        </div>

        {/* Platform */}
        <div className="lg:col-span-2 space-y-3">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Platform</p>
          <ul className="space-y-2">
            {[
              { label: 'Home', action: () => navigate('/') },
              { label: 'Features', action: () => scrollToSection('features') },
              { label: 'Industries', action: () => scrollToSection('outlets') },
              { label: 'Live Workflow', action: () => scrollToSection('workflow') },
              { label: 'About Us', action: () => scrollToSection('about') },
              { label: 'FAQ', action: () => scrollToSection('faq') },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={item.action}
                  className="text-left text-[#dce8dd]/90 hover:text-[#ffc188] transition cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Plans & Onboarding */}
        <div className="lg:col-span-3 space-y-3">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Plans by Outlet Size</p>
          <ul className="space-y-2">
            {[
              { label: 'Base Plan · Small (₹699/mo)', to: '/pricing' },
              { label: 'Standard Section+ · Medium (₹1,299/mo)', to: '/pricing' },
              { label: 'Pro Operations+ · Multi-Section (₹1,999/mo)', to: '/pricing' },
              { label: 'Premium QR+ · Big & Chains (₹2,999/mo)', to: '/pricing' },
            ].map((plan) => (
              <li key={plan.label}>
                <button
                  onClick={() => navigate(plan.to)}
                  className="text-left text-[#dce8dd]/90 hover:text-[#ffc188] transition cursor-pointer"
                >
                  {plan.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => scrollToSection('contact')}
            className="mt-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl gc-btn-orange text-white font-bold text-[11px] cursor-pointer"
          >
            Book Free Demo <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Sales & Support */}
        <div className="lg:col-span-3 space-y-3">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Sales &amp; Support Desk</p>
          <div className="space-y-2">
            {CONTACT_INFO.phones.map((phone) => (
              <a
                key={phone}
                href={`https://wa.me/91${phone}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackLeadSilently({ source: 'Footer Link', channel: 'WhatsApp' })}
                className="flex items-center gap-2 text-[#dce8dd]/90 hover:text-[#ffc188] transition"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                <span>WhatsApp: +91 {phone}</span>
              </a>
            ))}
            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              onClick={() => trackLeadSilently({ source: 'Footer Link', channel: 'Phone' })}
              className="flex items-center gap-2 text-[#dce8dd]/90 hover:text-[#ffc188] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#ffc188] shrink-0" />
              <span>Call: +91 {CONTACT_INFO.phones[0]}</span>
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              onClick={() => trackLeadSilently({ source: 'Footer Link', channel: 'Email' })}
              className="flex items-center gap-2 text-[#dce8dd]/90 hover:text-[#ffc188] transition break-all"
            >
              <Mail className="w-3.5 h-3.5 text-[#ffc188] shrink-0" />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>
          <div className="pt-1 flex items-center gap-1.5 text-[#bdde7f] text-[11px] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>7-Day Private Trial · Full Data Export</span>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#0e3c2d] px-4 sm:px-6 lg:px-8 py-4 text-[11px] text-[#dce8dd]/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} Zentro POS · A Zentro Product. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => navigate('/pricing')} className="hover:text-white cursor-pointer">
              Pricing
            </button>
            <button onClick={() => navigate('/terms')} className="hover:text-white cursor-pointer">
              Terms &amp; Conditions
            </button>
            <button onClick={() => navigate('/privacy')} className="hover:text-white cursor-pointer">
              Privacy Policy
            </button>
            <span className="text-[#bdde7f]">GST-Ready Cloud POS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
