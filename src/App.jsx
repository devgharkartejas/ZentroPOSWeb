import React from 'react';
import { Lock, ArrowLeft } from 'lucide-react';
import { navigate, useSpaPath } from './utils/router';
import HomePage from './components/HomePage';
import PricingPage from './components/PricingPage';
import LegalView from './components/LegalView';

export default function App() {
  const path = useSpaPath();

  if (path === '/pricing') return <PricingPage />;
  if (path === '/terms') return <LegalView type="terms" />;
  if (path === '/privacy') return <LegalView type="privacy" />;

  // Block any direct attempts to visit demo/internal routes on the public marketing deployment
  if (
    path.startsWith('/portal') ||
    path.startsWith('/manager') ||
    path.startsWith('/kitchen') ||
    path.startsWith('/waiter') ||
    path.startsWith('/admin') ||
    path.startsWith('/demo') ||
    path.startsWith('/trial')
  ) {
    return (
      <div className="min-h-screen bg-[#f7f8f4] flex items-center justify-center p-4">
        <div className="gc-card max-w-md w-full p-7 text-center space-y-4 gc-animate-in">
          <div className="w-12 h-12 rounded-2xl bg-[#fff6ec] text-[#dd651f] grid place-items-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-[#183e31]">Private Demo Access Required</h1>
          <p className="text-xs sm:text-sm text-[#526057] leading-relaxed">
            The live DineOne POS demo is hosted on a separate private environment. Request a 7-day trial on our
            home page to receive your private URL and credentials.
          </p>
          <div className="flex flex-wrap gap-2 justify-center pt-1">
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2.5 rounded-xl gc-btn-green text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Go to Home Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <HomePage />;
}
