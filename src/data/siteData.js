export const CONTACT_INFO = {
  phones: ['8010174426', '8767304332'],
  email: 'devgharkartejas32@gmail.com',
  supportHours: '10:00 AM – 10:00 PM (Daily)',
};

// Optional: Paste a free Google Apps Script Web App URL here to silently append every
// Book Demo submission into a Google Sheet (exportable as CSV) without any UI change.
export const LEADS_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwRxqTzmH3ICOzFWz0Ax6LcvimeQK5H-qc9H8RBtPCcTWAA7vkbucMnGTyeE8nlBzLI/exec';

export const PLAN_CHOICES = [
  'Not Sure Yet (Help Me Choose)',
  'Base Plan — Small (₹699/mo)',
  'Standard Section+ — Medium (₹1,299/mo)',
  'Pro Operations+ — Multi-Section (₹1,999/mo)',
  'Premium QR+ — Big & Chains (₹2,999/mo)',
];

export const TRUST_STATS = [
  { value: 'Fast Billing', label: 'Counter, Captain & QR Orders' },
  { value: 'AC & Family', label: 'Section-Wise Table Control' },
  { value: 'User + Pass', label: 'Role-Locked Staff Logins' },
  { value: '58/80mm Print', label: 'GST Thermal Receipts & KOT' },
];

export const RESTAURANT_SIZES = [
  {
    id: 'small',
    size: 'Small Restaurant',
    approx: '1 – 10 Tables · Up to ~60 orders/day',
    examples: 'Cafes, Dhabas, QSRs, Tea & Snack Corners',
    recommendedPlan: 'Base Plan (₹699/mo)',
  },
  {
    id: 'medium',
    size: 'Medium Restaurant',
    approx: '11 – 25 Tables · ~60–180 orders/day',
    examples: 'Family Dining, AC/Non-AC Halls, Casual Restaurants',
    recommendedPlan: 'Standard or Pro Plan (₹1,299 – ₹1,999/mo)',
  },
  {
    id: 'big',
    size: 'Big Restaurant',
    approx: '26+ Tables · 180+ orders/day',
    examples: 'Multi-Floor Dining, Fine Dine, Food Courts & Chains',
    recommendedPlan: 'Premium QR+ Plan (₹2,999/mo)',
  },
];

export const PRICING_PLANS = [
  {
    id: 'base',
    name: 'Base Plan',
    audience: 'Small Restaurants',
    approxSize: 'Approx. 1 – 10 Tables (up to ~60 orders/day)',
    monthlyPrice: 699,
    yearlyPrice: 6999,
    badge: 'Starting Plan',
    highlight: false,
    ctaText: 'Start Base Plan',
    summary: 'Everything a small cafe, dhaba, or single-hall eatery needs to replace paper KOTs and manual billing.',
    terminals: 'Manager Counter + Kitchen KDS + Owner Reports (3 Logins)',
    features: [
      'Username & Password login for every staff user',
      'Fast Counter Billing & Takeaway token orders',
      'Live Kitchen Display (KDS) with audio alerts & prep timers',
      'Split & Merge Bills (equal split, by item, or merge group bills)',
      'Separate bills on shared tables by customer nickname',
      'GST-ready bills, Cash vs. UPI tracking & Day Closing report',
      'Phone & WhatsApp support (10 AM – 10 PM)',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Section+',
    audience: 'Medium Restaurants',
    approxSize: 'Approx. 11 – 25 Tables (~60–180 orders/day)',
    monthlyPrice: 1299,
    yearlyPrice: 12999,
    badge: 'Most Popular',
    highlight: true,
    ctaText: 'Choose Standard',
    summary: 'Built for family & AC/Non-AC restaurants with waiters on the floor and thermal bill printers at the counter.',
    terminals: 'Counter + Kitchen + Captain/Waiter App + Owner (up to 8 Logins)',
    features: [
      'Everything in Base Plan',
      '58mm & 80mm Thermal Printing (Auto KOT & GST Bill)',
      'AC / Non-AC & Family / Non-Family table sections',
      'Captain / Waiter Tableside App (username & password login)',
      'Auto stock deduction & low-stock warning alerts',
      'No permanent bill deletion — full cancellation & discount logs',
      'Reopened paid bill tracking & staff activity audit trail',
    ],
  },
  {
    id: 'pro',
    name: 'Pro Operations+',
    audience: 'Medium to Big Restaurants',
    approxSize: 'Approx. 20 – 40 Tables (~150–300 orders/day)',
    monthlyPrice: 1999,
    yearlyPrice: 19999,
    badge: 'Multi-Section Pro',
    highlight: false,
    ctaText: 'Choose Pro',
    summary: 'Ideal for high-turnover multi-floor restaurants needing separate kitchen/tandoor printers and section analytics.',
    terminals: 'Unlimited Staff Logins + Multi-Printer KOT Routing',
    features: [
      'Everything in Standard Section+ Plan',
      'Multi-printer KOT routing (Kitchen, Tandoor, Beverages)',
      'Section-wise & item-wise sales reports (AC vs Non-AC, Family)',
      'Half/Full portions, add-ons & Veg/Non-Veg menu controls',
      'Multi-language menu support (English, Hindi, Marathi)',
      'Unlimited staff username & password accounts with role control',
      'Priority onboarding & hands-on staff training',
    ],
  },
  {
    id: 'premium',
    name: 'Premium QR+',
    audience: 'Big Restaurants & Chains',
    approxSize: 'Approx. 26+ Tables · Multi-Floor (200+ orders/day)',
    monthlyPrice: 2999,
    yearlyPrice: 29999,
    badge: 'QR Self-Ordering',
    highlight: false,
    ctaText: 'Go Premium QR+',
    summary: 'Complete automation for large restaurants & food courts where guests scan table QR codes to order directly.',
    terminals: 'Unlimited Staff + Unlimited Customer Table QR Menus',
    features: [
      'Everything in Pro Operations+ Plan',
      'Table QR Self-Ordering (no app download or phone number needed)',
      'Customer enters nickname; separate bills on shared tables via QR',
      'Manager approval on first QR order (blocks fake outside orders)',
      'Extra QR orders auto-join the same table bill & kitchen KOT',
      'Call Waiter button, live dish status & 15-min kitchen ETA on phone',
      'Full sales data export, custom branding & dedicated support',
    ],
  },
];
