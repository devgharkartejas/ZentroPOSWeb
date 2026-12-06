import React from 'react';
import { ArrowLeft, ShieldCheck, FileText, UtensilsCrossed } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { navigate } from '../utils/router';
import SiteFooter from './SiteFooter';

export default function LegalView({ type }) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f4]">
      <header className="bg-[#124b39] text-white px-4 sm:px-8 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 text-left cursor-pointer">
            <span className="w-9 h-9 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center">
              <UtensilsCrossed className="w-5 h-5" />
            </span>
            <span className="text-xl font-bold tracking-tight">
              Dine<span className="text-[#ffc188]">One</span>
            </span>
          </button>

          <button
            onClick={() => navigate('/')}
            className="px-3.5 py-2 rounded-xl bg-[#32634e] text-[#f1f8db] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 py-8 gc-animate-in">
        <div className="gc-card p-6 sm:p-8 space-y-6 text-sm text-[#202e26] leading-relaxed">
          <div className="flex items-center gap-3 border-b border-[#dce2da] pb-4">
            <div className="w-11 h-11 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center">
              {isPrivacy ? <ShieldCheck className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#183e31]">
                {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
              </h1>
              <p className="text-xs text-[#66726b]">Last updated: December 2026 · Zentro POS</p>
            </div>
          </div>

          {isPrivacy ? (
            <div className="space-y-4">
              <p>
                <strong>Zentro POS</strong> respects the privacy of restaurant owners and staff. Demo request details
                submitted on this website are sent directly to our WhatsApp desk only when you choose to submit them.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">1. Role &amp; Staff Security</h2>
              <p>
                Staff roles (Manager, Kitchen, Captain/Waiter, Owner) are protected by separate PIN logins. Every
                discount, cancellation, unpaid exit, and reopened bill is logged with timestamp and reason.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">2. Isolated Trial Environments</h2>
              <p>
                Each restaurant&apos;s trial demo is provisioned separately with private credentials and a time-limited
                access window.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">3. Contact Us</h2>
              <p>
                For privacy or support inquiries, contact <strong>{CONTACT_INFO.email}</strong> or{' '}
                <strong>{CONTACT_INFO.phones.join(' / ')}</strong>.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <p>
                By requesting a trial or subscribing to <strong>Zentro POS</strong>, you agree to the following
                service terms:
              </p>
              <h2 className="font-bold text-base text-[#183e31]">1. Private Demo &amp; Trial Access</h2>
              <p>
                Trial demos are provided for a limited evaluation period (typically 7 days) using private credentials
                issued by our onboarding team. Access may be paused or extended at Zentro POS&apos;s discretion.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">2. Subscription &amp; Setup</h2>
              <p>
                Production onboarding includes menu setup, staff PIN configuration, and training. Monthly and annual
                plans renew as agreed during onboarding.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">3. Support</h2>
              <p>
                Phone and WhatsApp support is available daily from 10:00 AM to 10:00 PM IST.
              </p>
            </div>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
