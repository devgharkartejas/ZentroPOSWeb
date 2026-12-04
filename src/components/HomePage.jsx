import React, { useEffect, useState } from 'react';
import {
  UtensilsCrossed,
  Play,
  Pause,
  Store,
  ChefHat,
  Utensils,
  ShieldCheck,
  Smartphone,
  Tablet,
  Monitor,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Receipt,
  Package,
  BarChart3,
  Coffee,
  ShoppingBag,
  Building2,
  Layers,
  Printer,
  ChevronDown,
  Clock,
  Lock,
  Wifi,
  Menu,
  X,
  Laptop,
} from 'lucide-react';
import { CONTACT_INFO, TRUST_STATS } from '../data/siteData';
import { navigate } from '../utils/router';
import SiteFooter from './SiteFooter';

const WORKFLOW_STEPS = [
  {
    step: 1,
    role: 'Captain / Waiter Floor App',
    title: 'Tableside Order Punching in 3 Taps',
    desc: 'Captains select an occupied or vacant table, choose Half/Full portions, add cooking notes, and fire orders straight to the counter & kitchen.',
    badge: 'Table 4 · KOT #104 Fired',
    icon: Smartphone,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
  {
    step: 2,
    role: 'Manager Counter POS',
    title: 'Instant Billing, Split/Merge & Verification',
    desc: 'Cashier receives instant audio alerts, manages dine-in & quick takeaway tokens, splits or merges friend bills, and settles Cash/UPI/Card.',
    badge: 'Counter Verified · Sent to KDS',
    icon: Store,
    color: 'bg-[#fff6ec] text-[#a44513]',
  },
  {
    step: 3,
    role: 'Kitchen Display System (KDS / KOT)',
    title: 'Smart Batch Timers & Sold-Out Control',
    desc: 'Kitchen staff clearly see new add-on items separate from running batches, assign prep timers (10m/15m/25m), and mark out-of-stock dishes.',
    badge: 'Preparing (12m) → Ready',
    icon: ChefHat,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
  {
    step: 4,
    role: 'Floor Service & Stock Sync',
    title: 'Ready-to-Serve Alerts & Auto Inventory',
    desc: 'Waiters get notified the moment dishes are ready, serve guests promptly, and DineOne automatically deducts dish inventory.',
    badge: 'Served · Inventory Updated',
    icon: Utensils,
    color: 'bg-[#fff6ec] text-[#a44513]',
  },
  {
    step: 5,
    role: 'Owner Cloud Analytics',
    title: 'Day Closing, Audit Logs & 35+ Reports',
    desc: 'Owners monitor live revenue, GST summaries, top-selling dishes, staff audit logs, and Z-Report day closing from anywhere.',
    badge: 'Paid · Synced to Reports',
    icon: BarChart3,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
];

const OUTLET_TYPES = [
  { icon: UtensilsCrossed, name: 'Fine Dining & Restaurants', desc: 'Table management, split/merge bills & captain floor flow' },
  { icon: Coffee, name: 'Cafes & Coffee Shops', desc: 'Fast counter billing, beverage modifiers & quick takeaway' },
  { icon: ShoppingBag, name: 'QSR & Fast Food', desc: 'High-speed takeaway tokens & kitchen prep timers' },
  { icon: Layers, name: 'Cloud Kitchens', desc: 'Centralized KOT display & real-time stock control' },
  { icon: Store, name: 'Bakeries & Sweet Shops', desc: 'Half/Full portions, quick price updates & GST-ready receipts' },
  { icon: Building2, name: 'Food Courts & Chains', desc: 'Role-locked staff PINs, audit logs & owner analytics' },
];

const CORE_FEATURES = [
  {
    icon: Receipt,
    title: 'Fast GST-Ready Billing',
    desc: 'Create dine-in or takeaway bills in seconds. Supports Cash, UPI, Card, partial split payments, and custom thermal receipts.',
  },
  {
    icon: Smartphone,
    title: 'Captain / Waiter Table App',
    desc: 'Waiters take table-wise orders on any phone or tablet, view live kitchen readiness, and serve faster without running to the counter.',
  },
  {
    icon: ChefHat,
    title: 'Smart Kitchen Display (KDS)',
    desc: 'Separates new add-on items from existing cooking batches with independent prep timers and instant Sold-Out controls.',
  },
  {
    icon: ShieldCheck,
    title: 'Role-Locked Staff PINs',
    desc: 'Separate PIN-protected screens for Manager, Kitchen, Waiter, and Owner so staff only see what they need.',
  },
  {
    icon: Package,
    title: 'Inventory & Low-Stock Alerts',
    desc: 'Auto-deducts plate stock on serve, alerts when items run low, and blocks zero-stock dishes across all terminals.',
  },
  {
    icon: BarChart3,
    title: '35+ Reports & Day Closing',
    desc: 'Track Cash vs. UPI collections, GST breakdowns, top dishes, cancelled/reopened bills, and full staff audit trails.',
  },
  {
    icon: Printer,
    title: 'Custom Branded Receipts',
    desc: 'Configure restaurant name, GSTIN, address, and footer message on your 58mm/80mm thermal receipts with live preview.',
  },
  {
    icon: Lock,
    title: 'Private Controlled Trials',
    desc: 'Evaluate DineOne in an isolated, password-protected trial environment configured specifically for your restaurant.',
  },
];

const DEVICES = [
  { icon: Monitor, name: 'Desktop & Touch POS', desc: 'Windows / Mac counter billing' },
  { icon: Laptop, name: 'Laptops', desc: 'Owner & manager back-office' },
  { icon: Tablet, name: 'Android & iPad', desc: 'Kitchen Display & billing' },
  { icon: Smartphone, name: 'Smartphones', desc: 'Captain tableside ordering' },
  { icon: Printer, name: 'Thermal Printers', desc: '58mm & 80mm KOT/Bill print' },
];

const FAQS = [
  {
    q: 'How do I get access to the DineOne live demo?',
    a: 'Submit your restaurant details in the Request a Private Demo form below or message us on WhatsApp. Our onboarding team will create your personal Client ID & Password for a private 7-day trial.',
  },
  {
    q: 'Can visitors open the demo directly from this website?',
    a: 'No. To protect client configurations and keep trial environments private, demo access is provisioned individually with your own Client ID and Password.',
  },
  {
    q: 'What devices does DineOne support?',
    a: 'DineOne runs smoothly in any modern browser on Windows PCs, laptops, Android tablets, iPads, and smartphones—no expensive proprietary hardware required.',
  },
  {
    q: 'How long is the trial and what happens after it ends?',
    a: 'Every approved restaurant receives a 7-day guided software trial with full role screens (Counter, Captain, Kitchen, Owner). Our team can extend or pause access anytime on request.',
  },
];

export default function HomePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [recipient, setRecipient] = useState(CONTACT_INFO.phones[0]);
  const [demoForm, setDemoForm] = useState({ name: '', outlet: '', phone: '', city: '' });

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [playing]);

  // RoyalPOS-style smooth scroll-reveal animations
  useEffect(() => {
    const els = document.querySelectorAll('.gc-reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = WORKFLOW_STEPS[activeStep];
  const CurrentIcon = current.icon;

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f4]">
      {/* Sticky Responsive SaaS Navbar */}
      <header className="sticky top-0 z-40 bg-[#124b39]/95 backdrop-blur-md text-white px-4 sm:px-6 lg:px-8 py-3 border-b border-[#2c6450]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 text-left cursor-pointer">
            <span className="w-10 h-10 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center shadow-sm shrink-0">
              <UtensilsCrossed className="w-5 h-5" />
            </span>
            <div>
              <span className="text-xl font-bold tracking-tight block leading-none">
                Dine<span className="text-[#ffc188]">One</span>
              </span>
              <span className="text-[11px] text-[#dce8dd]">Cloud Restaurant POS</span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#dce8dd]">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#workflow" className="hover:text-white transition">Live Flow</a>
            <a href="#outlets" className="hover:text-white transition">Outlets</a>
            <a href="#devices" className="hover:text-white transition">Devices</a>
            <button onClick={() => navigate('/pricing')} className="hover:text-white transition cursor-pointer">
              Pricing
            </button>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition"
            >
              Call: {CONTACT_INFO.phones[0]}
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex px-4 py-2 rounded-xl gc-btn-orange text-xs sm:text-sm font-bold items-center gap-1.5 gc-pulse-cta"
            >
              Request Demo <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#2c6450] flex flex-col gap-2 text-sm font-semibold text-[#dce8dd] gc-animate-in">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-lg hover:bg-white/10">Features</a>
            <a href="#workflow" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-lg hover:bg-white/10">Live Flow</a>
            <a href="#outlets" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-lg hover:bg-white/10">Outlets</a>
            <a href="#devices" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-lg hover:bg-white/10">Supported Devices</a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('/pricing');
              }}
              className="text-left py-2 px-2 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              Pricing
            </button>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-lg hover:bg-white/10">FAQ</a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 py-2.5 px-4 rounded-xl gc-btn-orange text-center text-xs font-bold"
            >
              Request Private 7-Day Demo
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16 gc-animate-in">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf4eb] border border-[#d9e3d7] text-[#175540] text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                All-in-One POS for Restaurants, Cafes, QSRs &amp; Cloud Kitchens
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold text-[#183e31] leading-[1.15] tracking-tight">
                Fast Restaurant Billing, KOT &amp; Kitchen Control
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#526057] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Unite your <strong>Counter POS</strong>, <strong>Captain Table App</strong>,{' '}
                <strong>Kitchen Display (KDS)</strong>, and <strong>Owner Analytics</strong> in one fast cloud
                system. Request a private 7-day trial tailored for your outlet.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3">
                <a
                  href="#contact"
                  className="px-6 py-3.5 rounded-xl gc-btn-orange font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  Book Your Private Demo <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  onClick={() => navigate('/pricing')}
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#dce2da] text-[#183e31] font-bold text-sm hover:border-[#175540] transition cursor-pointer"
                >
                  View Plans &amp; Pricing
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2 text-[11px] sm:text-xs font-semibold text-[#526057]">
                <span className="inline-flex items-center justify-center lg:justify-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> 7-Day Trial
                </span>
                <span className="inline-flex items-center justify-center lg:justify-start gap-1.5">
                  <Wifi className="w-4 h-4 text-[#dd651f] shrink-0" /> Live KDS Sync
                </span>
                <span className="inline-flex items-center justify-center lg:justify-start gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#175540] shrink-0" /> PIN Security
                </span>
              </div>
            </div>

            {/* Animated RoyalPOS-Style Live POS Ecosystem Card */}
            <div className="lg:col-span-6 relative">
              <div className="gc-card p-4 sm:p-6 bg-white shadow-xl border-2 border-[#d9e3d7] space-y-4 sm:space-y-5 gc-float">
                <div className="flex items-center justify-between border-b border-[#edf4eb] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-[#183e31]">DineOne Live Sync Architecture</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#edf4eb] text-[#175540] text-[11px] font-bold">
                    Real-Time POS
                  </span>
                </div>

                {/* Connected Nodes */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 items-center text-center">
                  <div className="p-2.5 sm:p-3 rounded-xl bg-[#f7f8f4] border border-[#dce2da] space-y-1.5">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 mx-auto rounded-lg bg-[#edf4eb] text-[#175540] grid place-items-center">
                      <Tablet className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] sm:text-xs font-bold text-[#183e31]">Captain App</p>
                    <p className="text-[10px] text-[#66726b]">Table 4 Punched</p>
                  </div>

                  <div className="space-y-2">
                    <div className="h-0.5 w-full gc-flow-line" />
                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#124b39] text-white space-y-1 shadow-md">
                      <Monitor className="w-4 h-4 sm:w-5 sm:h-5 mx-auto text-[#ffc188]" />
                      <p className="text-[11px] sm:text-xs font-bold">Main POS</p>
                      <p className="text-[10px] text-[#dce8dd]">Bill &amp; KOT Hub</p>
                    </div>
                    <div className="h-0.5 w-full gc-flow-line" />
                  </div>

                  <div className="p-2.5 sm:p-3 rounded-xl bg-[#fff6ec] border border-[#f5d5be] space-y-1.5">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 mx-auto rounded-lg bg-white text-[#dd651f] grid place-items-center shadow-xs">
                      <ChefHat className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] sm:text-xs font-bold text-[#183e31]">Kitchen KDS</p>
                    <p className="text-[10px] text-[#a44513]">KOT #104 · 12m</p>
                  </div>
                </div>

                {/* Sample Live Ticket */}
                <div className="rounded-xl bg-[#f7f8f4] border border-[#dce2da] p-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src="/assets/thali.jpg"
                      alt="Restaurant dish"
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg object-cover border border-[#dce2da] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#183e31] truncate">Table 4 · Royal Veg Thali × 2</p>
                      <p className="text-[11px] text-[#66726b] flex items-center gap-1 mt-0.5 truncate">
                        <Clock className="w-3 h-3 text-[#dd651f] shrink-0" /> Preparing in Kitchen · GST Ready
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#175540] text-white text-xs font-bold shrink-0">
                    ₹540
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10 sm:mt-12">
            {TRUST_STATS.map((stat, i) => (
              <div key={stat.label} className={`gc-card p-4 text-center gc-reveal gc-delay-${i + 1}`}>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#175540]">{stat.value}</p>
                <p className="text-[11px] sm:text-xs text-[#66726b] font-semibold mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Outlet Types */}
        <section id="outlets" className="bg-white border-y border-[#dce2da] py-12 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2 gc-reveal">
              <span className="px-3 py-1 rounded-full bg-[#edf4eb] text-[#175540] text-xs font-bold">
                Industry-Ready Workflows
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
                Built for Every Type of Food &amp; Beverage Outlet
              </h2>
              <p className="text-xs sm:text-sm text-[#66726b]">
                Flexible workflows tailored for dine-in restaurants, cafes, quick-service counters, and cloud kitchens.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {OUTLET_TYPES.map((o, idx) => {
                const Icon = o.icon;
                return (
                  <div
                    key={o.name}
                    className={`gc-card gc-card-hover p-5 bg-[#f7f8f4] flex items-start gap-4 gc-reveal gc-delay-${(idx % 3) + 1}`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-[#183e31]">{o.name}</h3>
                      <p className="text-xs text-[#66726b] mt-1 leading-relaxed">{o.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Full 8-Feature Suite */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 gc-reveal">
            <span className="px-3 py-1 rounded-full bg-[#fff6ec] text-[#a44513] text-xs font-bold">
              Complete Restaurant Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
              Everything Your Staff Needs to Run Smoothly
            </h2>
            <p className="text-xs sm:text-sm text-[#66726b]">
              From fast table-side order punching to GST receipts, inventory tracking, and owner analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CORE_FEATURES.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className={`gc-card gc-card-hover p-5 space-y-2.5 gc-reveal gc-delay-${(idx % 4) + 1}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#fff6ec] text-[#a44513] grid place-items-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#183e31]">{f.title}</h3>
                  <p className="text-xs text-[#66726b] leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Supported Hardware & Devices Strip (RoyalPOS-style) */}
        <section id="devices" className="bg-white border-y border-[#dce2da] py-12 gc-reveal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-bold text-[#183e31]">Runs on Your Existing Devices</h2>
              <p className="text-xs sm:text-sm text-[#66726b]">
                No proprietary hardware lock-in. Use any phone, tablet, laptop, or thermal printer.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {DEVICES.map((d) => {
                const Icon = d.icon;
                return (
                  <div key={d.name} className="gc-card gc-card-hover p-4 text-center space-y-2 bg-[#f7f8f4]">
                    <div className="w-10 h-10 mx-auto rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-[#183e31]">{d.name}</p>
                    <p className="text-[11px] text-[#66726b]">{d.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Animated Interactive Workflow Player (RoyalPOS-style) */}
        <section id="workflow" className="px-4 sm:px-6 py-12 sm:py-14 gc-reveal">
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-bold text-[#183e31]">How DineOne Works Live</h2>
              <p className="text-xs sm:text-sm text-[#66726b]">
                Watch how an order flows seamlessly from Captain to Counter, Kitchen, and Owner Reports.
              </p>
            </div>

            <div className="gc-card overflow-hidden shadow-xl border-2 border-[#d9e3d7]">
              <div className="px-4 sm:px-5 py-3.5 bg-[#124b39] text-white flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Sparkles className="w-4 h-4 text-[#ffc188]" />
                  <span>LIVE POS WORKFLOW ({activeStep + 1} / {WORKFLOW_STEPS.length})</span>
                </div>
                <button
                  onClick={() => setPlaying((p) => !p)}
                  className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition"
                >
                  {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {playing ? 'Pause' : 'Play'}
                </button>
              </div>

              <div className="grid grid-cols-5 gap-1 p-2 bg-[#edf4eb] border-b border-[#d9e3d7]">
                {WORKFLOW_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    onClick={() => {
                      setActiveStep(idx);
                      setPlaying(false);
                    }}
                    className={`py-2 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      idx === activeStep ? 'bg-[#175540] text-white shadow-xs' : 'bg-white/70 text-[#66726b] hover:bg-white'
                    }`}
                  >
                    <span className="hidden sm:inline">Step </span>
                    {s.step}
                  </button>
                ))}
              </div>

              <div key={current.step} className="p-5 sm:p-6 space-y-4 bg-white gc-animate-in min-h-[225px] flex flex-col justify-between">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl grid place-items-center gc-float ${current.color}`}>
                    <CurrentIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-[#f7f8f4] border border-[#dce2da] text-[#183e31]">
                    {current.badge}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#dd651f]">{current.role}</p>
                  <h3 className="text-lg sm:text-xl font-bold text-[#183e31] mt-1">{current.title}</h3>
                  <p className="text-xs sm:text-sm text-[#66726b] mt-2 leading-relaxed">{current.desc}</p>
                </div>

                <div className="w-full h-1.5 bg-[#edf4eb] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#dd651f] transition-all duration-500"
                    style={{ width: `${((activeStep + 1) / WORKFLOW_STEPS.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-6 gc-reveal">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">Frequently Asked Questions</h2>
            <p className="text-xs sm:text-sm text-[#66726b]">Everything you need to know before requesting your private trial.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="gc-card overflow-hidden">
                  <button
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-[#183e31] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#175540] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#526057] leading-relaxed border-t border-[#e5e8e1] pt-3 gc-animate-in">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact & Request Private Demo Section */}
        <section id="contact" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 gc-reveal">
          <div className="gc-card p-5 sm:p-8 bg-[#124b39] text-white grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#32634e] text-[#f1f8db] text-xs font-bold">
                Private Trial Provisioning
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold">Request Your Private 7-Day Demo</h2>
              <p className="text-xs sm:text-sm text-[#dce8dd] leading-relaxed">
                Demo access is shared privately by our team. Send your outlet details on WhatsApp and we will
                activate your dedicated Client ID &amp; Password.
              </p>
              <div className="space-y-1.5 text-xs text-[#dce8dd] pt-1">
                <div className="flex flex-wrap gap-3">
                  {CONTACT_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      className="underline hover:text-[#ffc188]"
                      href={`https://wa.me/91${phone}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp: +91 {phone}
                    </a>
                  ))}
                </div>
                <a className="block underline hover:text-[#ffc188]" href={`mailto:${CONTACT_INFO.email}`}>
                  {CONTACT_INFO.email}
                </a>
                <p>
                  <strong>Support Hours:</strong> {CONTACT_INFO.supportHours}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:${CONTACT_INFO.phones[0]}`}
                  className="px-5 py-2.5 rounded-xl gc-btn-orange font-bold text-xs"
                >
                  Call {CONTACT_INFO.phones[0]}
                </a>
                <button
                  onClick={() => navigate('/pricing')}
                  className="px-5 py-2.5 rounded-xl bg-white text-[#124b39] font-bold text-xs cursor-pointer hover:bg-[#edf4eb] transition"
                >
                  View Pricing
                </button>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const message = `Hi DineOne, I would like to request a private 7-day POS demo for "${demoForm.outlet}". Name: ${demoForm.name}. Phone: ${demoForm.phone}. City: ${demoForm.city || 'Not specified'}.`;
                window.open(`https://wa.me/91${recipient}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
              }}
              className="md:col-span-6 bg-white text-[#202e26] rounded-2xl p-5 space-y-3 text-xs shadow-lg"
            >
              <p className="font-bold text-sm text-[#183e31]">Request Private Demo Access</p>
              <input
                required
                type="text"
                aria-label="Your Name"
                placeholder="Your Full Name"
                value={demoForm.name}
                onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
              />
              <input
                required
                type="text"
                aria-label="Restaurant or Cafe Name"
                placeholder="Restaurant / Cafe / QSR Name"
                value={demoForm.outlet}
                onChange={(e) => setDemoForm({ ...demoForm, outlet: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  required
                  type="tel"
                  aria-label="Phone Number"
                  placeholder="WhatsApp Number"
                  value={demoForm.phone}
                  onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
                />
                <input
                  type="text"
                  aria-label="City"
                  placeholder="City"
                  value={demoForm.city}
                  onChange={(e) => setDemoForm({ ...demoForm, city: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
                />
              </div>
              <label className="block font-semibold text-[#526057]">
                Send request to WhatsApp
                <select
                  className="mt-1 block w-full p-2.5 border border-[#dce2da] rounded-xl bg-white"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                >
                  {CONTACT_INFO.phones.map((phone) => (
                    <option key={phone} value={phone}>
                      +91 {phone}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="w-full py-3 rounded-xl gc-btn-green font-bold cursor-pointer">
                Request Demo on WhatsApp
              </button>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
