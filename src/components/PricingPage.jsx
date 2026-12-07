import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowLeft,
  UtensilsCrossed,
  QrCode,
  Printer,
  Users,
  Split,
  Sparkles,
  Check,
  Minus,
} from 'lucide-react';
import { navigate } from '../utils/router';
import { PRICING_PLANS, RESTAURANT_SIZES, PLAN_CHOICES } from '../data/siteData';
import SiteFooter from './SiteFooter';
import BookDemoModal from './BookDemoModal';
import { FloralCreeperDivider } from './TraditionalMotif';

const COMPARISON_ROWS = [
  { feature: 'Restaurant Size (Approx.)', base: '1–10 Tables', standard: '11–25 Tables', pro: '20–40 Tables', premium: '26+ Tables' },
  { feature: 'Username & Password per Staff', base: true, standard: true, pro: true, premium: true },
  { feature: 'Split & Merge Bills', base: true, standard: true, pro: true, premium: true },
  { feature: 'Separate Bills on Shared Tables', base: true, standard: true, pro: true, premium: true },
  { feature: '58mm & 80mm Thermal Printing', base: false, standard: true, pro: true, premium: true },
  { feature: 'AC / Non-AC & Family Sections', base: false, standard: true, pro: true, premium: true },
  { feature: 'Captain / Waiter Tableside App', base: false, standard: true, pro: true, premium: true },
  { feature: 'Low-Stock Alerts & Audit Logs', base: false, standard: true, pro: true, premium: true },
  { feature: 'Multi-Printer KOT & Section Reports', base: false, standard: false, pro: true, premium: true },
  { feature: 'Multi-Language Menu (EN / HI / MR)', base: false, standard: false, pro: true, premium: true },
  { feature: 'Customer Table QR Self-Ordering', base: false, standard: false, pro: false, premium: true },
  { feature: 'Call Waiter & Live ETA on Phone', base: false, standard: false, pro: false, premium: true },
];

export default function PricingPage() {
  const [bookDemoOpen, setBookDemoOpen] = useState(false);
  const [selectedPlanLabel, setSelectedPlanLabel] = useState(PLAN_CHOICES[0]);
  const [billing, setBilling] = useState('monthly'); // 'monthly' | 'yearly'
  const goToContact = (planChoice = PLAN_CHOICES[0]) => {
    setSelectedPlanLabel(planChoice);
    setBookDemoOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f4]">
      <header className="sticky top-0 z-40 bg-[#124b39]/80 backdrop-blur-md text-white px-4 sm:px-8 py-3.5 border-b border-white/15 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 text-left cursor-pointer">
            <span className="w-10 h-10 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center">
              <UtensilsCrossed className="w-5 h-5" />
            </span>
            <div>
              <span className="text-xl font-bold tracking-tight block leading-none">
                Zentro<span className="text-[#ffc188]">POS</span>
              </span>
              <span className="text-[11px] text-[#dce8dd]">by Zentro · Transparent Pricing</span>
            </div>
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => navigate('/')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-[#f1f8db] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Home
            </button>
            <button
              onClick={() => goToContact()}
              className="px-4 py-2 rounded-xl gc-btn-orange text-xs font-bold cursor-pointer"
            >
              Book Demo
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-10 space-y-10 gc-animate-in">
        {/* Hero Heading + Billing Toggle */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#edf4eb] text-[#175540] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#dd651f]" />
            Plans for Small, Medium &amp; Big Restaurants
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183e31]">
            Simple Pricing That Grows With Your Tables
          </h1>
          <p className="text-sm sm:text-base text-[#66726b]">
            Start at <strong>₹699/month</strong> on your existing phone, tablet, or counter PC. Upgrade anytime as you add thermal printing, AC/Family sections, or Table QR ordering.
          </p>

          <FloralCreeperDivider className="pt-1" />

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center bg-white p-1.5 rounded-2xl border border-[#dce2da] shadow-xs">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                billing === 'monthly' ? 'bg-[#175540] text-white' : 'text-[#526057] hover:text-[#183e31]'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition inline-flex items-center gap-1.5 ${
                billing === 'yearly' ? 'bg-[#175540] text-white' : 'text-[#526057] hover:text-[#183e31]'
              }`}
            >
              Yearly Billing
              <span className="px-2 py-0.5 rounded-full bg-[#fff6ec] text-[#dd651f] text-[10px] font-extrabold">
                ~2 Months Free
              </span>
            </button>
          </div>
        </div>

        {/* Restaurant Size Approximate Guide */}
        <div className="grid md:grid-cols-3 gap-4">
          {RESTAURANT_SIZES.map((item) => (
            <div key={item.id} className="gc-card p-4 bg-white/90 border border-[#dce2da] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-[#183e31]">{item.size}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#edf4eb] text-[#175540] text-[11px] font-bold">
                  {item.recommendedPlan}
                </span>
              </div>
              <p className="text-xs font-bold text-[#dd651f]">{item.approx}</p>
              <p className="text-xs text-[#66726b]">{item.examples}</p>
            </div>
          ))}
        </div>

        {/* 4 Plan Cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
            const unit = billing === 'monthly' ? '/ month' : '/ year';
            const isPremium = plan.id === 'premium';

            return (
              <div
                key={plan.id}
                className={`gc-card gc-card-hover p-5 sm:p-6 flex flex-col justify-between space-y-5 relative ${
                  plan.highlight
                    ? 'border-2 border-[#175540] shadow-md'
                    : isPremium
                    ? 'border-2 border-[#dd651f]/70'
                    : ''
                }`}
              >

                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        plan.highlight
                          ? 'bg-[#175540] text-white'
                          : isPremium
                          ? 'bg-[#dd651f] text-white'
                          : 'bg-[#edf4eb] text-[#175540]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                    <span className="text-[11px] font-bold text-[#66726b]">{plan.audience}</span>
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold text-[#183e31]">{plan.name}</h2>
                    <p className="text-[11px] font-semibold text-[#a44513] mt-0.5">{plan.approxSize}</p>
                    <p className="text-xs text-[#526057] mt-1.5 leading-relaxed">{plan.summary}</p>
                    <p className="text-[11px] font-bold text-[#175540] bg-[#edf4eb] px-2.5 py-1 rounded-lg mt-2">
                      {plan.terminals}
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl font-extrabold text-[#183e31]">
                      ₹{price.toLocaleString('en-IN')}{' '}
                      <span className="text-xs font-semibold text-[#66726b]">{unit}</span>
                    </p>
                    <p className="text-[11px] text-[#66726b] mt-1">
                      + One-time Setup: ₹1,500 – ₹2,000 (optional)
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs text-[#526057] pt-3 border-t border-[#e5e8e1]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex gap-2 items-start">
                        <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    const match = PLAN_CHOICES.find((c) => c.toLowerCase().includes(plan.id)) || PLAN_CHOICES[0];
                    goToContact(match);
                  }}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs cursor-pointer transition ${
                    isPremium
                      ? 'gc-btn-orange'
                      : plan.highlight
                      ? 'gc-btn-green'
                      : 'border border-[#175540] text-[#175540] hover:bg-[#edf4eb]'
                  }`}
                >
                  {plan.ctaText}
                </button>
              </div>
            );
          })}
        </div>

        {/* Key Highlights Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="gc-card p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#183e31]">Username &amp; Password</p>
              <p className="text-[11px] text-[#66726b] mt-0.5">Every Manager, Captain, Kitchen &amp; Owner gets their own login.</p>
            </div>
          </div>
          <div className="gc-card p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#fff6ec] text-[#dd651f] grid place-items-center shrink-0">
              <Split className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#183e31]">Split &amp; Merge Bills</p>
              <p className="text-[11px] text-[#66726b] mt-0.5">Split equally, by item, shared dish, or merge friend bills in 1 tap.</p>
            </div>
          </div>
          <div className="gc-card p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center shrink-0">
              <Printer className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#183e31]">Thermal &amp; Sections</p>
              <p className="text-[11px] text-[#66726b] mt-0.5">58/80mm thermal receipts plus AC, Non-AC &amp; Family table sections.</p>
            </div>
          </div>
          <div className="gc-card p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#fff6ec] text-[#dd651f] grid place-items-center shrink-0">
              <QrCode className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#183e31]">QR Orders (Premium)</p>
              <p className="text-[11px] text-[#66726b] mt-0.5">Guests scan table QR, enter a nickname &amp; order with no app download.</p>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="gc-card overflow-hidden">
          <div className="px-5 py-4 bg-[#124b39] text-white flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-base">Compare Plans Side-by-Side</h3>
              <p className="text-xs text-[#dce8dd]">See exactly what is included for Small, Medium &amp; Big restaurants.</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#edf4eb] text-[#183e31] font-bold">
                <tr>
                  <th className="p-3.5">Feature</th>
                  <th className="p-3.5 text-center">Base (₹699)</th>
                  <th className="p-3.5 text-center">Standard (₹1,299)</th>
                  <th className="p-3.5 text-center">Pro (₹1,999)</th>
                  <th className="p-3.5 text-center">Premium QR+ (₹2,999)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e8e1] bg-white">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#f7f8f4]">
                    <td className="p-3.5 font-semibold text-[#183e31]">{row.feature}</td>
                    {['base', 'standard', 'pro', 'premium'].map((key) => {
                      const val = row[key];
                      return (
                        <td key={key} className="p-3.5 text-center">
                          {typeof val === 'string' ? (
                            <span className="font-bold text-[#175540]">{val}</span>
                          ) : val ? (
                            <Check className="w-4 h-4 text-[#175540] mx-auto" />
                          ) : (
                            <Minus className="w-4 h-4 text-[#b7c2b9] mx-auto" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Trial, Setup & Terms Strip */}
        <div className="gc-card p-5 sm:p-6 bg-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[#fff6ec] text-[#a44513] text-[11px] font-bold">
              7-Day Private Trial · ₹0
            </span>
            <h3 className="text-lg font-bold text-[#183e31]">
              One-Time Setup: ₹1,500 – ₹2,000 (Optional)
            </h3>
            <p className="text-xs text-[#526057] max-w-2xl">
              Includes creating your restaurant account, entering menu &amp; prices, setting up AC/Family table sections &amp; QR codes, staff username/password logins, and training. Thermal printers, tablets &amp; QR stands are charged separately. Cancel anytime with 1 month&apos;s notice and export your full sales data.
            </p>
          </div>
          <button
            onClick={goToContact}
            className="px-5 py-3 rounded-xl gc-btn-orange text-xs font-bold shrink-0 cursor-pointer"
          >
            Request 7-Day Free Trial
          </button>
        </div>
      </main>

      <SiteFooter />
      <BookDemoModal
        open={bookDemoOpen}
        onClose={() => setBookDemoOpen(false)}
        defaultPlan={selectedPlanLabel}
        source="Pricing Page"
      />
    </div>
  );
}
