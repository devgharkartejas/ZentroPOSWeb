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
  Check,
  HelpCircle,
  Mail,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_INFO, PLAN_CHOICES, TRUST_STATS } from '../data/siteData';
import { navigate } from '../utils/router';
import { trackLeadSilently } from '../utils/leadTracker';
import SiteFooter from './SiteFooter';
import BookDemoModal from './BookDemoModal';
import { FloralCreeperDivider, CornerFloralAccent } from './TraditionalMotif';

const WORKFLOW_STEPS = [
  {
    step: 1,
    role: 'Captain App or Table QR (Premium)',
    title: 'Tableside Order or QR Scan + Nickname',
    desc: 'Captains punch orders in 3 taps across AC, Non-AC & Family sections—or on Premium, guests scan the table QR, enter a nickname (e.g. "Rahul"), and order with no app download.',
    badge: 'Table 4 – Rahul #12 · Placed',
    icon: Smartphone,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
  {
    step: 2,
    role: 'Manager Counter POS',
    title: 'Accept First Order, Split/Merge & Thermal Print',
    desc: 'Manager verifies the first order (blocking fake outside orders), prints 58/80mm KOTs, splits or merges friend bills, and settles Cash or UPI.',
    badge: 'Accepted · Sent to Kitchen',
    icon: Store,
    color: 'bg-[#fff6ec] text-[#a44513]',
  },
  {
    step: 3,
    role: 'Kitchen Display System (KDS / KOT)',
    title: 'Loud Alerts, Batch Timers & Sold-Out Control',
    desc: 'Kitchen gets an audio alert, clearly sees new add-on items separate from running batches, sets prep timers (10m/15m/25m), and marks Sold-Out dishes.',
    badge: 'Preparing (15m) → Ready',
    icon: ChefHat,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
  {
    step: 4,
    role: 'Floor Service & Auto Stock',
    title: 'Waiter Serves & Stock Deducts Automatically',
    desc: 'Waiters get notified when food is ready, serve the table, and Zentro POS deducts dish stock—while extra orders from the same phone auto-join the bill.',
    badge: 'Served · Inventory Updated',
    icon: Utensils,
    color: 'bg-[#fff6ec] text-[#a44513]',
  },
  {
    step: 5,
    role: 'Session Closing & Owner Reports',
    title: 'Paid Settlement, Table Free & Audit Logs',
    desc: 'Once full Cash/UPI payment is confirmed, the bill closes, the table becomes Free, and sales + staff logs sync to Owner reports.',
    badge: 'Paid · Table Free',
    icon: BarChart3,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
];

const BEFORE_ITEMS = [
  'Handwritten KOTs and shouted orders — mistakes at rush hour',
  'Slow manual billing and confusion between counter and kitchen',
  'No live stock visibility — dishes sold out without staff knowing',
  'Day-end totals tallied by hand, cash and UPI never quite matching',
  'No clear audit trail for discounts, cancelled bills, or reopened receipts',
];

const AFTER_ITEMS = [
  'Orders punched in seconds, KOTs auto-routed to the kitchen display',
  'Counter, Captain, and Kitchen stay synced in real time across devices',
  'Live dish stock updates automatically when orders are served',
  'Day-end summary ready — cash, UPI, and GST tallied accurately',
  'Live reports show top dishes, low stock, and full staff audit logs',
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
    title: 'Fast Billing, Split & Merge',
    desc: 'Create dine-in, takeaway, or section bills in seconds. Split equally, by item, shared dish, or merge friend bills cleanly.',
    points: ['Split by Item / Equal / Shared', 'Merge Separate Phone Bills', 'Separate Bills on Shared Tables'],
  },
  {
    icon: Smartphone,
    title: 'AC, Non-AC & Family Sections',
    desc: 'Organize tables into AC Hall, Non-AC Hall, Family Section, and Regular tables with Captain tableside ordering.',
    points: ['AC / Non-AC & Family Maps', 'Half / Full Portion Support', 'Cooking Notes & Ready Alerts'],
  },
  {
    icon: ChefHat,
    title: 'Smart Kitchen Display (KDS)',
    desc: 'Separates new add-on items from running batches with loud audio alerts, prep timers (10m/15m/25m), and Sold-Out toggles.',
    points: ['Audio Chime on New KOT', '10m / 15m / 25m Prep Timers', 'One-Tap Sold Out Control'],
  },
  {
    icon: ShieldCheck,
    title: 'Username + Password & Fraud Guard',
    desc: 'Every Manager, Captain, Kitchen, and Owner logs in with their own Username & Password with strict anti-fraud controls.',
    points: ['Individual Staff Logins', 'No Permanent Bill Deletion', 'Cancel & Reopen Reasons Logged'],
  },
  {
    icon: Package,
    title: 'Inventory & Low-Stock Alerts',
    desc: 'Auto-deducts plate stock on serve, alerts when items run low, and blocks zero-stock dishes across all terminals.',
    points: ['Auto Stock Deduction', 'Low-Stock Warning Badges', 'Restores Stock on Cancel'],
  },
  {
    icon: BarChart3,
    title: 'Reports & Day Closing',
    desc: 'Track Cash vs. UPI collections, unpaid/cancelled bills, top-selling dishes, and midnight-safe Day Closing summaries.',
    points: ['Cash vs. UPI Breakdown', 'Pending & Unpaid Review', 'CSV / Printable Day Summary'],
  },
  {
    icon: Printer,
    title: '58mm & 80mm Thermal Printing',
    desc: 'Print crisp KOTs and GST-ready thermal receipts with your restaurant name, GSTIN, section, and custom footer.',
    points: ['58mm & 80mm Thermal Ready', 'Editable GSTIN & Header', 'Live Receipt Preview'],
  },
  {
    icon: Lock,
    title: 'Table QR Orders (Premium)',
    desc: 'Guests scan the table QR, enter a nickname, and order without any app download or phone number—Manager approves first order.',
    points: ['No App or Phone Needed', 'Fake Outside Order Guard', 'Call Waiter & Live ETA'],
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
    q: 'What is Zentro POS?',
    a: 'Zentro POS is a cloud-based restaurant POS and billing platform that connects your Counter Billing, Captain/Waiter Table App, Kitchen Display (KDS/KOT), Inventory, and Owner Analytics in one unified system.',
  },
  {
    q: 'Will Zentro POS work for a small restaurant, cafe, or food truck?',
    a: 'Yes! Zentro POS works seamlessly for single-counter cafes, food trucks, bakeries, QSRs, and full-service dine-in restaurants. You can start with one billing screen and add Captain or Kitchen screens anytime.',
  },
  {
    q: 'Can I use Zentro POS on Android, iPad, or Windows?',
    a: 'Yes. Zentro POS runs in any modern browser across Windows PCs, laptops, Android tablets, iPads, and smartphones—no expensive proprietary hardware lock-in.',
  },
  {
    q: 'What is the price of Zentro POS?',
    a: 'Plans are tailored by restaurant size: Base Plan starts at ₹699/month for Small restaurants (1–10 tables), Standard Section+ at ₹1,299/month (11–25 tables with thermal printing & AC/Family sections), Pro at ₹1,999/month, and Premium QR+ at ₹2,999/month (26+ tables with Table QR self-ordering). Yearly plans include ~2 months free.',
  },
  {
    q: 'Is KOT (Kitchen Order Ticket) & Kitchen Display supported?',
    a: 'Yes. Orders punched by your Captain or Counter Manager appear immediately on the Kitchen Display with audio alerts, prep timers, new add-on batch separation, and one-tap Sold-Out toggles.',
  },
  {
    q: 'Does Zentro POS make GST bills and track Cash vs. UPI?',
    a: 'Yes. Zentro POS generates GST-ready thermal receipts with your GSTIN, supports split and merged bills, partial Cash + UPI settlements, and full Day Closing Z-Reports.',
  },
  {
    q: 'Can I run multiple terminals like Counter, Captain, and Kitchen together?',
    a: 'Yes. Your Counter Manager, Waiters/Captains, Kitchen staff, and Owner can each open their PIN-locked terminal screen simultaneously on separate devices.',
  },
  {
    q: 'Can I update my menu items, prices, and stock anytime?',
    a: 'Yes. Owners can add new dishes, upload photos, change Half/Full prices, and restock inventory from the Admin panel, updating all staff screens instantly.',
  },
];

export default function HomePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookDemoOpen, setBookDemoOpen] = useState(false);
  const [recipient, setRecipient] = useState(CONTACT_INFO.phones[0]);
  const [demoForm, setDemoForm] = useState({
    name: '',
    outlet: '',
    phone: '',
    email: '',
    city: '',
    plan: PLAN_CHOICES[0],
  });

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [playing]);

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
      {/* Sticky Responsive SaaS Navbar (Slightly Transparent for Scroll Visibility) */}
      <header className="sticky top-0 z-40 bg-[#124b39]/78 backdrop-blur-md text-white px-4 sm:px-6 lg:px-8 py-3 border-b border-white/15 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 text-left cursor-pointer">
            <span className="w-10 h-10 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center shadow-sm shrink-0">
              <UtensilsCrossed className="w-5 h-5" />
            </span>
            <div>
              <span className="text-xl font-bold tracking-tight block leading-none">
                Zentro<span className="text-[#ffc188]">POS</span>
              </span>
              <span className="text-[11px] text-[#dce8dd]">by Zentro · Cloud Restaurant POS</span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#dce8dd]">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#outlets" className="hover:text-white transition">Industries</a>
            <button onClick={() => navigate('/pricing')} className="hover:text-white transition cursor-pointer">
              Pricing
            </button>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setBookDemoOpen(true)}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl gc-btn-orange text-xs sm:text-sm font-bold items-center gap-1.5 cursor-pointer"
            >
              Book Demo <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#2c6450] flex flex-col gap-2 text-sm font-semibold text-[#dce8dd] gc-animate-in">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-lg hover:bg-white/10">Features</a>
            <a href="#outlets" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-lg hover:bg-white/10">Industries</a>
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
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-lg hover:bg-white/10">About</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-lg hover:bg-white/10">Contact</a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setBookDemoOpen(true);
              }}
              className="mt-1 py-2.5 px-4 rounded-xl gc-btn-orange text-center text-xs font-bold cursor-pointer"
            >
              Book Demo
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16 gc-animate-in">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf4eb] border border-[#c8dac5] text-[#124b39] text-xs font-bold">
                <UtensilsCrossed className="w-3.5 h-3.5 text-[#dd651f]" />
                <span>All-in-One POS for Restaurants, Cafes, QSRs &amp; Cloud Kitchens</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold text-[#183e31] leading-[1.15] tracking-tight">
                Fast Restaurant Billing, KOT &amp; Kitchen Control
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#526057] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Unite your <strong>Counter POS</strong>, <strong>Captain Table App</strong>,{' '}
                <strong>Kitchen Display (KDS)</strong>, and <strong>Owner Analytics</strong> in one fast cloud
                system. Book a live demo tailored for your outlet.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3">
                <button
                  onClick={() => setBookDemoOpen(true)}
                  className="px-6 py-3.5 rounded-xl gc-btn-orange font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Book Demo <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate('/pricing')}
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#dce2da] text-[#183e31] font-bold text-sm hover:border-[#175540] transition cursor-pointer"
                >
                  View Plans &amp; Pricing
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2 text-[11px] sm:text-xs font-semibold text-[#526057]">
                <span className="inline-flex items-center justify-center lg:justify-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Guided Setup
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
              <div className="gc-card p-4 sm:p-6 bg-white shadow-xl border-2 border-[#d9e3d7] space-y-4 sm:space-y-5 gc-float relative overflow-hidden">
                <CornerFloralAccent position="top-right" />
                <div className="flex items-center justify-between border-b border-[#edf4eb] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                    <span className="text-xs font-bold text-[#183e31]">Zentro POS Live Sync Architecture</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#edf4eb] text-[#175540] text-[11px] font-bold">
                    Real-Time POS
                  </span>
                </div>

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

          {/* Trust Highlights Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10 sm:mt-12">
            {TRUST_STATS.map((stat, i) => (
              <div key={stat.label} className={`gc-card p-4 text-center gc-reveal gc-delay-${i + 1}`}>
                <p className="text-xl sm:text-2xl font-extrabold text-[#175540]">{stat.value}</p>
                <p className="text-[11px] sm:text-xs text-[#66726b] font-semibold mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RoyalPOS-Style BEFORE & AFTER Comparison Section */}
        <FloralCreeperDivider className="pb-2" />
        <section className="bg-white border-y border-[#dce2da] py-14 sm:py-16 gc-reveal">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <p className="text-xs font-extrabold tracking-widest uppercase text-[#175540]">BEFORE &amp; AFTER</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#183e31] tracking-tight">
                A Day at the Counter, Before &amp; After Zentro POS
              </h2>
              <p className="text-xs sm:text-sm text-[#66726b]">
                Same kitchen, same staff — a very different day once the billing and KOT flow just works.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* BEFORE */}
              <div className="rounded-2xl border border-[#e7e2df] bg-[#faf9f8] p-6 sm:p-7 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 text-[11px] font-extrabold tracking-wider uppercase">
                  BEFORE
                </span>
                <ul className="space-y-3.5 text-xs sm:text-sm text-[#3d4a42]">
                  {BEFORE_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* AFTER */}
              <div className="rounded-2xl border-2 border-[#a9d4c2] bg-white p-6 sm:p-7 space-y-4 shadow-sm">
                <span className="inline-block px-3 py-1 rounded-full bg-[#e3f4ec] text-[#175540] text-[11px] font-extrabold tracking-wider uppercase">
                  AFTER
                </span>
                <ul className="space-y-3.5 text-xs sm:text-sm text-[#183e31] font-medium">
                  {AFTER_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#175540] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Outlet Types */}
        <section id="outlets" className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-8">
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
                  className={`gc-card gc-card-hover p-5 bg-white flex items-start gap-4 gc-reveal gc-delay-${(idx % 3) + 1}`}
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
        </section>

        {/* RoyalPOS-Style Features & Detailed Explanation Grid */}
        <section id="features" className="scroll-mt-20 bg-white border-y border-[#dce2da] py-12 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2 gc-reveal">
              <span className="px-3 py-1 rounded-full bg-[#fff6ec] text-[#a44513] text-xs font-bold">
                Complete Restaurant Suite
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
                Powerful Features Built for Speed &amp; Control
              </h2>
              <p className="text-xs sm:text-sm text-[#66726b]">
                Every tool your counter cashier, captains, kitchen chefs, and owners need—working together seamlessly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {CORE_FEATURES.map((f, idx) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className={`gc-card gc-card-hover p-5 bg-[#f7f8f4] space-y-3 gc-reveal gc-delay-${(idx % 4) + 1}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#fff6ec] text-[#a44513] grid place-items-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-[#183e31]">{f.title}</h3>
                    <p className="text-xs text-[#526057] leading-relaxed">{f.desc}</p>
                    <ul className="space-y-1.5 pt-2 border-t border-[#dce2da] text-[11px] font-semibold text-[#175540]">
                      {f.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#dd651f] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Supported Hardware & Devices Strip */}
        <section id="devices" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 gc-reveal">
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
                <div key={d.name} className="gc-card gc-card-hover p-4 text-center space-y-2 bg-white">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-[#183e31]">{d.name}</p>
                  <p className="text-[11px] text-[#66726b]">{d.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Animated Interactive Workflow Player */}
        <section id="workflow" className="px-4 sm:px-6 pb-14 gc-reveal">
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-bold text-[#183e31]">How Zentro POS Works Live</h2>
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

        {/* About Us Section */}
        <section id="about" className="scroll-mt-20 bg-white border-y border-[#dce2da] py-14 gc-reveal">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#edf4eb] text-[#175540] text-xs font-bold">
                About Zentro POS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
                Simple, Accountable Restaurant Software Without Hardware Lock-In
              </h2>
              <p className="text-xs sm:text-sm text-[#526057] leading-relaxed">
                Zentro POS was created to give independent restaurants, cafes, QSRs, and cloud kitchens the same speed
                and billing control as large chains—without expensive proprietary POS terminals. From Captain table
                ordering to Kitchen Display timers and Owner audit logs, every screen is built for real rush-hour
                hospitality teams.
              </p>
            </div>
            <div className="md:col-span-5 gc-card p-5 bg-[#f7f8f4] space-y-3 text-xs">
              <p className="font-bold text-sm text-[#183e31]">What You Get With Zentro POS</p>
              <ul className="space-y-2 text-[#526057]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Guided menu &amp; GSTIN setup
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Hands-on training for counter &amp; kitchen staff
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Works on existing phones, tablets &amp; PCs
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#175540] shrink-0" /> Direct WhatsApp &amp; phone support (10 AM – 10 PM)
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* RoyalPOS-Style 2-Column FAQ Grid */}
        <FloralCreeperDivider className="pt-6" />
        <section id="faq" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8 gc-reveal">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#183e31]">Frequently Asked Questions</h2>
            <p className="text-xs sm:text-sm text-[#66726b]">
              Everything restaurant, cafe, and QSR owners ask before getting started.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-3.5 items-start">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="gc-card overflow-hidden">
                  <button
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-xs sm:text-sm text-[#183e31] cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-[#edf4eb] text-[#175540] grid place-items-center shrink-0">
                        <HelpCircle className="w-4 h-4" />
                      </span>
                      <span>{item.q}</span>
                    </span>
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

        {/* Attractive Contact Us + Book Demo Section */}
        <section id="contact" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8 gc-reveal">
          <div className="text-center space-y-1.5">
            <p className="text-xs font-extrabold tracking-widest uppercase text-[#175540]">GET IN TOUCH</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#183e31]">Contact Us</h2>
          </div>

          {/* 3 Contact Info Cards (RoyalPOS-inspired, enhanced) */}
          <div className="grid sm:grid-cols-3 gap-4">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              onClick={() => trackLeadSilently({ source: 'Contact Info Card', channel: 'Email' })}
              className="gc-card gc-card-hover p-5 flex items-center gap-4 bg-white"
            >
              <div className="w-11 h-11 rounded-xl bg-[#175540] text-white grid place-items-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#183e31]">Email</p>
                <p className="text-xs text-[#66726b] truncate mt-0.5">{CONTACT_INFO.email}</p>
              </div>
            </a>

            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              onClick={() => trackLeadSilently({ source: 'Contact Info Card', channel: 'Phone' })}
              className="gc-card gc-card-hover p-5 flex items-center gap-4 bg-white"
            >
              <div className="w-11 h-11 rounded-xl bg-[#175540] text-white grid place-items-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#183e31]">Phone &amp; WhatsApp</p>
                <p className="text-xs text-[#66726b] mt-0.5">+91 {CONTACT_INFO.phones[0]} / {CONTACT_INFO.phones[1]}</p>
              </div>
            </a>

            <div className="gc-card gc-card-hover p-5 flex items-center gap-4 bg-white">
              <div className="w-11 h-11 rounded-xl bg-[#dd651f] text-white grid place-items-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#183e31]">Support Hours</p>
                <p className="text-xs text-[#66726b] mt-0.5">{CONTACT_INFO.supportHours}</p>
              </div>
            </div>
          </div>

          {/* Book Demo Card */}
          <div className="rounded-2xl border border-[#2c6450] p-5 sm:p-8 bg-[#124b39] text-white shadow-xl grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#32634e] text-[#f1f8db] text-xs font-bold">
                Book a Live Demo
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">Ready to Upgrade Your Restaurant Billing?</h3>
              <p className="text-xs sm:text-sm text-[#dce8dd] leading-relaxed">
                Send your outlet details on WhatsApp and our team will schedule a guided walkthrough tailored for your
                restaurant, cafe, or QSR.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/91${CONTACT_INFO.phones[0]}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackLeadSilently({ ...demoForm, source: 'Book Demo Card Button', channel: 'WhatsApp' })}
                  className="px-5 py-2.5 rounded-xl gc-btn-orange font-bold text-xs inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent('Zentro POS Demo Request')}`}
                  onClick={() => trackLeadSilently({ ...demoForm, source: 'Book Demo Card Button', channel: 'Email' })}
                  className="px-5 py-2.5 rounded-xl bg-white/15 border border-white/25 text-white font-bold text-xs inline-flex items-center gap-1.5 hover:bg-white/25 transition"
                >
                  <Mail className="w-4 h-4" /> Email Us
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
                trackLeadSilently({ ...demoForm, source: 'Home Contact Form', channel: 'WhatsApp' });
                const message = `Hi Zentro POS, I would like to book a POS demo for "${demoForm.outlet}".\nPlan Interest: ${demoForm.plan}\nName: ${demoForm.name}\nPhone: ${demoForm.phone}\nEmail: ${demoForm.email || 'Not specified'}\nCity: ${demoForm.city || 'Not specified'}\n[Source: Home Contact Form]`;
                window.open(`https://wa.me/91${recipient}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
              }}
              className="md:col-span-6 bg-white text-[#202e26] rounded-2xl p-5 space-y-3 text-xs shadow-lg"
            >
              <p className="font-bold text-sm text-[#183e31]">Book Demo</p>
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
                  type="email"
                  aria-label="Email Address"
                  placeholder="Email Address (Optional)"
                  value={demoForm.email}
                  onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
                />
              </div>
              <input
                type="text"
                aria-label="City"
                placeholder="City"
                value={demoForm.city}
                onChange={(e) => setDemoForm({ ...demoForm, city: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
              />
              <label className="block font-semibold text-[#526057]">
                Which plan are you looking for?
                <select
                  aria-label="Select Plan"
                  className="mt-1 block w-full p-2.5 border border-[#dce2da] rounded-xl bg-white font-semibold text-[#183e31]"
                  value={demoForm.plan}
                  onChange={(e) => setDemoForm({ ...demoForm, plan: e.target.value })}
                >
                  {PLAN_CHOICES.map((plan) => (
                    <option key={plan} value={plan}>
                      {plan}
                    </option>
                  ))}
                </select>
              </label>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button type="submit" className="w-full py-3 rounded-xl gc-btn-green font-bold cursor-pointer">
                  Book on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => {
                    trackLeadSilently({ ...demoForm, source: 'Home Contact Form', channel: 'Email' });
                    const subject = `Zentro POS Demo Request — ${demoForm.outlet || 'Restaurant'} (${demoForm.plan})`;
                    const body = `Hi Zentro POS,\n\nI would like to book a POS demo.\nPlan Interest: ${demoForm.plan}\nName: ${demoForm.name || '-'}\nRestaurant: ${demoForm.outlet || '-'}\nPhone: ${demoForm.phone || '-'}\nEmail: ${demoForm.email || '-'}\nCity: ${demoForm.city || '-'}\nSource: Home Contact Form`;
                    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                  }}
                  className="w-full py-3 rounded-xl border border-[#175540] text-[#175540] font-bold hover:bg-[#edf4eb] transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" /> Send via Email
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
      <BookDemoModal open={bookDemoOpen} onClose={() => setBookDemoOpen(false)} />

      {/* Floating WhatsApp Helper (RoyalPOS-style) */}
      <a
        href={`https://wa.me/91${CONTACT_INFO.phones[0]}`}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackLeadSilently({ source: 'Floating WhatsApp Helper', channel: 'WhatsApp' })}
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 group"
        aria-label="Chat on WhatsApp"
      >
        <span className="hidden sm:inline-block px-3 py-1.5 rounded-full bg-white border border-[#dce2da] shadow-md text-xs font-bold text-[#183e31]">
          May I help you?
        </span>
        <span className="w-12 h-12 rounded-full bg-[#25D366] text-white grid place-items-center shadow-lg group-hover:scale-105 transition">
          <MessageCircle className="w-6 h-6" />
        </span>
      </a>
    </div>
  );
}
