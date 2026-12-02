'use client';

import { ArrowRight, CheckCircle2, ChevronDown, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

const exampleQueries = [
  'I want to study Data Science in Germany under €20k total',
  'Which universities accept 6.5 CGPA for Mechanical Engineering?',
  'Compare blocked account providers for Indian students',
];

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden" aria-labelledby="hero-heading">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-50 via-white to-white dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-full blur-3xl" />

      <div className="container-xl mx-auto px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800 mb-8 animate-in">
            <span className="text-overline text-primary-700 dark:text-primary-300">New: AI Visa Interview Simulator</span>
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" aria-hidden="true" />
          </div>

          {/* Headline */}
          <h1 id="hero-heading" className="font-display font-bold text-display-md text-neutral-900 dark:text-neutral-50 mb-6 leading-tight animate-in" style={{ animationDelay: '100ms' }}>
            Your Study Abroad Journey,<br />
            <span className="text-primary-500">Intelligent.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-body-xl text-neutral-600 dark:text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-in" style={{ animationDelay: '200ms' }}>
            From choosing a country to getting permanent residency — one AI platform guides you through every step.
            90%+ visa success rate. 20% cost savings. Zero stress.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-in" style={{ animationDelay: '300ms' }}>
            <Button asChild size="lg" variant="primary" className="w-full sm:w-auto min-w-[200px]">
              <a href="/sign-up?redirect=/onboarding">
                Start Free — No Credit Card
                <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto min-w-[200px]">
              <a href="#demo">Try AI Search Demo</a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-neutral-500 dark:text-neutral-400 animate-in" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-success-500" aria-hidden="true" />
              <span>Free forever for basic features</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-success-500" aria-hidden="true" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-success-500" aria-hidden="true" />
              <span>GDPR & DPDP compliant</span>
            </div>
          </div>
        </div>

        {/* AI Search Bar */}
        <div className="mt-16 max-w-4xl mx-auto animate-in" style={{ animationDelay: '500ms' }} aria-label="AI Search Demo">
          <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-card p-2">
            <div className="flex gap-3">
              <Search className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-1" aria-hidden="true" />
              <input
                type="text"
                placeholder="I have 7.2 CGPA, IELTS 6.5, 2 years experience, ₹15 lakh budget..."
                className="flex-1 bg-transparent px-4 py-4 text-body-lg text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 focus:outline-none"
                aria-label="Describe your profile for AI recommendations"
              />
            </div>
          </div>

          {/* Example Queries */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            <span>Try:</span>
            {exampleQueries.map((query) => (
              <button
                key={query}
                className="px-3 py-1.5 text-body-xs text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 rounded-full hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {query}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <ChevronDown className="w-6 h-6 text-neutral-400" />
      </div>
    </section>
  );
}