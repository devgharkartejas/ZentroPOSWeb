import React, { useState } from 'react';
import { CheckCircle2, ArrowLeft, UtensilsCrossed } from 'lucide-react';
import { navigate } from '../utils/router';
import SiteFooter from './SiteFooter';
import BookDemoModal from './BookDemoModal';

export default function PricingPage() {
  const [bookDemoOpen, setBookDemoOpen] = useState(false);
  const goToContact = () => setBookDemoOpen(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f4]">
      <header className="bg-[#124b39] text-white px-4 sm:px-8 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 text-left cursor-pointer">
            <span className="w-10 h-10 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center">
              <UtensilsCrossed className="w-5 h-5" />
            </span>
            <div>
              <span className="text-xl font-bold tracking-tight block leading-none">
                Dine<span className="text-[#ffc188]">One</span>
              </span>
              <span className="text-[11px] text-[#dce8dd]">Transparent Pricing</span>
            </div>
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => navigate('/')}
              className="px-3.5 py-2 rounded-xl bg-[#32634e] text-[#f1f8db] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Home
            </button>
            <button
              onClick={goToContact}
              className="px-4 py-2 rounded-xl gc-btn-orange text-xs font-bold cursor-pointer"
            >
              Book Demo
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-10 space-y-10 gc-animate-in">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-3 py-1 rounded-full bg-[#edf4eb] text-[#175540] text-xs font-bold">
            Simple, Honest Restaurant Pricing
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183e31]">
            Start With a Private 7-Day Trial
          </h1>
          <p className="text-sm sm:text-base text-[#66726b]">
            No expensive hardware lock-in. Runs on your existing phone, tablet, or counter computer.
          </p>
        </div>

        {/* 3 Plan Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {/* Trial + Setup */}
          <div className="gc-card gc-card-hover p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#edf4eb] text-[#175540]">
                Step 1 · Onboarding
              </span>
              <h2 className="text-xl font-bold text-[#183e31]">Private Trial &amp; Setup</h2>
              <div>
                <p className="text-3xl font-extrabold text-[#183e31]">
                  ₹0 <span className="text-sm font-semibold text-[#66726b]">/ first 7 days</span>
                </p>
                <p className="text-xs text-[#dd651f] font-bold mt-1">One-time Setup: ₹1,500 – ₹2,000</p>
              </div>
              <ul className="space-y-2 text-xs text-[#526057] pt-2 border-t border-[#e5e8e1]">
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Full menu &amp; price entry done for you
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Custom bill header &amp; GSTIN setup
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Staff PIN logins &amp; hands-on training
                </li>
              </ul>
            </div>
            <button
              onClick={goToContact}
              className="w-full py-2.5 rounded-xl border border-[#175540] text-[#175540] font-bold text-xs cursor-pointer hover:bg-[#edf4eb] transition"
            >
              Request Private Trial
            </button>
          </div>

          {/* Monthly Plan */}
          <div className="gc-card gc-card-hover p-6 border-2 border-[#175540] flex flex-col justify-between space-y-5 relative">
            <span className="absolute -top-3 right-5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#dd651f] text-white">
              Most Flexible
            </span>
            <div className="space-y-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#fff6ec] text-[#a44513]">
                Monthly Subscription
              </span>
              <h2 className="text-xl font-bold text-[#183e31]">Monthly Plan</h2>
              <div>
                <p className="text-3xl font-extrabold text-[#183e31]">
                  ₹499 <span className="text-sm font-semibold text-[#66726b]">/ month</span>
                </p>
                <p className="text-xs text-[#66726b] mt-1">1st Year Total (with ₹2,000 setup): ₹7,988</p>
              </div>
              <ul className="space-y-2 text-xs text-[#526057] pt-2 border-t border-[#e5e8e1]">
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Cloud hosting, daily backups &amp; updates
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Counter POS, Captain App, Kitchen KDS &amp; Admin
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Phone &amp; WhatsApp support (10 AM – 10 PM)
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Cancel anytime with 1 month&apos;s notice
                </li>
              </ul>
            </div>
            <button onClick={goToContact} className="w-full py-2.5 rounded-xl gc-btn-green font-bold text-xs cursor-pointer">
              Contact Sales for Monthly
            </button>
          </div>

          {/* Yearly Plan */}
          <div className="gc-card gc-card-hover p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#edf4eb] text-[#175540]">
                Best Value · 2 Months Free
              </span>
              <h2 className="text-xl font-bold text-[#183e31]">Yearly Plan</h2>
              <div>
                <p className="text-3xl font-extrabold text-[#183e31]">
                  ₹4,999 <span className="text-sm font-semibold text-[#66726b]">/ year</span>
                </p>
                <p className="text-xs text-[#175540] font-bold mt-1">1st Year Total (with ₹2,000 setup): ₹6,999</p>
              </div>
              <ul className="space-y-2 text-xs text-[#526057] pt-2 border-t border-[#e5e8e1]">
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Save ~₹1,000 compared to monthly billing
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> All updates, bug fixes &amp; sales analytics reports
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Full sales data export anytime
                </li>
              </ul>
            </div>
            <button onClick={goToContact} className="w-full py-2.5 rounded-xl gc-btn-orange font-bold text-xs cursor-pointer">
              Get Started Yearly
            </button>
          </div>
        </div>
      </main>

      <SiteFooter />
      <BookDemoModal open={bookDemoOpen} onClose={() => setBookDemoOpen(false)} />
    </div>
  );
}
