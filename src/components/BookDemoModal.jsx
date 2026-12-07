import React, { useEffect, useState } from 'react';
import { X, UtensilsCrossed, Mail } from 'lucide-react';
import { CONTACT_INFO, PLAN_CHOICES } from '../data/siteData';
import { trackLeadSilently } from '../utils/leadTracker';

export default function BookDemoModal({ open, onClose, defaultPlan = PLAN_CHOICES[0], source = 'Book Demo Modal' }) {
  const [recipient, setRecipient] = useState(CONTACT_INFO.phones[0]);
  const [demoForm, setDemoForm] = useState({
    name: '',
    outlet: '',
    phone: '',
    email: '',
    city: '',
    plan: defaultPlan,
  });

  useEffect(() => {
    if (open) {
      setDemoForm((prev) => ({ ...prev, plan: defaultPlan || PLAN_CHOICES[0] }));
    }
  }, [open, defaultPlan]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#11281e]/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-[#dce2da] gc-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#124b39] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#ffdfb3] text-[#184f38] grid place-items-center">
              <UtensilsCrossed className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold leading-none">Book Your Free Demo</h3>
              <p className="text-[11px] text-[#dce8dd] mt-0.5">We will schedule a live walkthrough on WhatsApp</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
            aria-label="Close Book Demo popup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            trackLeadSilently({ ...demoForm, source, channel: 'WhatsApp' });
            const message = `Hi Zentro POS, I would like to book a POS demo for "${demoForm.outlet}".\nPlan Interest: ${demoForm.plan}\nName: ${demoForm.name}\nPhone: ${demoForm.phone}\nEmail: ${demoForm.email || 'Not specified'}\nCity: ${demoForm.city || 'Not specified'}\n[Source: ${source}]`;
            window.open(`https://wa.me/91${recipient}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
            onClose();
          }}
          className="p-5 space-y-3 text-xs text-[#202e26]"
        >
          <div>
            <label className="block font-bold text-[#183e31] mb-1">Your Full Name</label>
            <input
              required
              type="text"
              placeholder="Enter your full name"
              value={demoForm.name}
              onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
            />
          </div>

          <div>
            <label className="block font-bold text-[#183e31] mb-1">Restaurant / Cafe / QSR Name</label>
            <input
              required
              type="text"
              placeholder="e.g. Spice Garden"
              value={demoForm.outlet}
              onChange={(e) => setDemoForm({ ...demoForm, outlet: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block font-bold text-[#183e31] mb-1">WhatsApp Number</label>
              <input
                required
                type="tel"
                placeholder="10-digit number"
                value={demoForm.phone}
                onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
              />
            </div>
            <div>
              <label className="block font-bold text-[#183e31] mb-1">City</label>
              <input
                type="text"
                placeholder="e.g. Pune"
                value={demoForm.city}
                onChange={(e) => setDemoForm({ ...demoForm, city: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#183e31] mb-1">Email Address (Optional)</label>
            <input
              type="email"
              placeholder="you@restaurant.com"
              value={demoForm.email}
              onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] focus:outline-none focus:border-[#175540]"
            />
          </div>

          <div>
            <label className="block font-bold text-[#183e31] mb-1">Select Plan</label>
            <select
              value={demoForm.plan}
              onChange={(e) => setDemoForm({ ...demoForm, plan: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white font-semibold text-[#183e31]"
            >
              {PLAN_CHOICES.map((plan) => (
                <option key={plan} value={plan}>
                  {plan}
                </option>
              ))}
            </select>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <button type="submit" className="w-full py-3 rounded-xl gc-btn-orange font-bold text-xs sm:text-sm cursor-pointer">
              Book on WhatsApp
            </button>
            <button
              type="button"
              onClick={() => {
                trackLeadSilently({ ...demoForm, source, channel: 'Email' });
                const subject = `Zentro POS Demo Request — ${demoForm.outlet || 'Restaurant'} (${demoForm.plan})`;
                const body = `Hi Zentro POS,\n\nI would like to book a POS demo.\nPlan Interest: ${demoForm.plan}\nName: ${demoForm.name || '-'}\nRestaurant: ${demoForm.outlet || '-'}\nPhone: ${demoForm.phone || '-'}\nEmail: ${demoForm.email || '-'}\nCity: ${demoForm.city || '-'}\nSource: ${source}`;
                window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                onClose();
              }}
              className="w-full py-3 rounded-xl border border-[#175540] text-[#175540] font-bold text-xs sm:text-sm hover:bg-[#edf4eb] transition cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <Mail className="w-4 h-4" /> Send via Email
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
