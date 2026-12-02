'use client';

import React, { useState } from 'react';
import { Check, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';

const pricingTiers = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfect for exploring and starting your journey',
    monthlyPrice: 0,
    yearlyPrice: 0,
    ctaText: 'Get Started Free',
    ctaLink: '/sign-up?redirect=/onboarding',
    features: [
      'AI University Match (3 searches/month)',
      'Basic SOP Generator (1 draft)',
      'Visa Document Checklist',
      'Cost Calculator (Basic)',
      'Housing Search Access',
      'Community Access',
      'Mobile App',
    ],
    notIncluded: [
      'Unlimited AI Searches',
      'Advanced SOP/LOR/CV Generation',
      'Visa Interview Simulator',
      'Loan & Forex Comparisons',
      'Contract Analyzer',
      'AI Tutor & Exam Prep',
      'Job Matching & Resume Optimizer',
      'Priority Support',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'For serious applicants who want full AI power',
    monthlyPrice: 19,
    yearlyPrice: 190,
    ctaText: 'Start Free Trial',
    ctaLink: '/sign-up?plan=premium',
    features: [
      'Unlimited AI University Match',
      'Advanced SOP/LOR/CV Generation',
      'Visa Interview Simulator (Unlimited)',
      'Loan Comparison & Eligibility',
      'Forex Rate Alerts & Comparison',
      'Blocked Account Comparison',
      'Housing Fraud Detection',
      'Contract Analyzer',
      'Budget Planner & Expense Tracker',
      'AI Tutor (Course-specific)',
      'Exam Preparation Tools',
      'Flashcards & Spaced Repetition',
      'Job Matching & Applications',
      'Resume Optimizer (ATS)',
      'Cover Letter Generator',
      'Salary Calculator',
      'Priority Email Support',
      '14-day Free Trial',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For power users and families planning together',
    monthlyPrice: 49,
    yearlyPrice: 490,
    ctaText: 'Contact Sales',
    ctaLink: '/contact?plan=pro',
    features: [
      'Everything in Premium',
      'Family Plan (Up to 4 profiles)',
      'Dedicated Consultant Access',
      'Application Review by Experts',
      'Visa Interview Coaching (Live)',
      'Custom Finance Planning',
      'Housing Concierge Service',
      'Career Mentorship Program',
      'Alumni Network Access',
      'Tax Optimization Consultation',
      'Blue Card & PR Pathway Planning',
      'Family Reunification Support',
      'Priority Phone & WhatsApp Support',
      'SLA Guarantee',
      'Custom Integrations',
    ],
  },
];

export function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" className="py-20 lg:py-28" aria-labelledby="pricing-heading">
      <div className="container-xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="pricing-heading" className="font-display font-bold text-display-md text-neutral-900 dark:text-neutral-50 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-body-lg text-neutral-600 dark:text-neutral-400 mb-8">
            Start free. Upgrade when you need more power. No hidden fees.
          </p>

          {/* Billing Toggle */}
          <BillingToggle
            onChange={setBillingPeriod}
            value={billingPeriod}
            monthlyLabel="Monthly"
            yearlyLabel="Yearly (Save 2 months)"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricingTiers.map((tier) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              billingPeriod={billingPeriod}
              isPopular={tier.id === 'premium'}
            />
          ))}
        </div>

        {/* Feature Comparison */}
        <div className="mt-20">
          <PricingFeatureComparison tiers={pricingTiers} billingPeriod={billingPeriod} />
        </div>

        {/* FAQ Link */}
        <div className="text-center mt-12">
          <a href="#faq" className="text-body-md text-primary-600 dark:text-primary-400 hover:underline font-medium">
            Have questions? View our FAQ →
          </a>
        </div>
      </div>
    </section>
  );
}

function BillingToggle({
  onChange,
  value,
  monthlyLabel,
  yearlyLabel,
}: {
  onChange: (value: 'monthly' | 'yearly') => void;
  value: 'monthly' | 'yearly';
  monthlyLabel: string;
  yearlyLabel: string;
}) {
  return (
    <div className="inline-flex items-center p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl gap-1">
      <button
        onClick={() => onChange('monthly')}
        className={cn(
          'px-4 py-2 rounded-lg text-body-sm font-medium transition-all',
          value === 'monthly'
            ? 'bg-white dark:bg-neutral-900 shadow-card text-neutral-900 dark:text-neutral-50'
            : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50'
        )}
      >
        {monthlyLabel}
      </button>
      <button
        onClick={() => onChange('yearly')}
        className={cn(
          'px-4 py-2 rounded-lg text-body-sm font-medium transition-all',
          value === 'yearly'
            ? 'bg-white dark:bg-neutral-900 shadow-card text-neutral-900 dark:text-neutral-50'
            : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50'
        )}
      >
        {yearlyLabel}
      </button>
    </div>
  );
}

function PricingCard({
  tier,
  billingPeriod,
  isPopular,
}: {
  tier: typeof pricingTiers[0];
  billingPeriod: 'monthly' | 'yearly';
  isPopular: boolean;
}) {
  const price = billingPeriod === 'yearly' ? tier.yearlyPrice : tier.monthlyPrice;
  const periodLabel = billingPeriod === 'yearly' ? '/year' : '/month';
  const yearlySavings = tier.monthlyPrice * 2;

  return (
    <Card className={cn(
      'relative flex flex-col p-6 lg:p-8',
      isPopular
        ? 'border-2 border-primary-500 dark:border-primary-500 shadow-card scale-[1.02] lg:scale-[1.05] z-10'
        : 'border-neutral-200 dark:border-neutral-700 hover:shadow-card'
    )}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-500 text-white text-overline font-semibold rounded-full">
          Most Popular
        </div>
      )}

      {/* Tier Header */}
      <div className="mb-8">
        <h3 className="font-display font-semibold text-heading-lg text-neutral-900 dark:text-neutral-50 mb-2">
          {tier.name}
        </h3>
        <p className="text-body-sm text-neutral-600 dark:text-neutral-400">
          {tier.description}
        </p>
      </div>

      {/* Price */}
      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-display-md text-neutral-900 dark:text-neutral-50">
            {price === 0 ? 'Free' : `€${price}`}
          </span>
          <span className="text-body-md text-neutral-500 dark:text-neutral-400">{periodLabel}</span>
        </div>
        {billingPeriod === 'yearly' && price > 0 && (
          <p className="text-body-xs text-success-600 dark:text-success-400 mt-1">
            Save €{yearlySavings} vs monthly
          </p>
        )}
      </div>

      {/* CTA */}
      <Button
        asChild
        variant={isPopular ? 'primary' : 'outline'}
        size="lg"
        className="w-full mb-8"
      >
        <a href={tier.ctaLink}>{tier.ctaText}</a>
      </Button>

      {/* Features */}
      <ul className="flex-1 space-y-4" role="list">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-body-sm text-neutral-600 dark:text-neutral-400">
            <Check className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>

      {/* Not Included (for Free tier) */}
      {tier.notIncluded && (
        <ul className="space-y-4 mt-6 border-t border-neutral-200 dark:border-neutral-700 pt-6" role="list">
          {tier.notIncluded.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-body-sm text-neutral-400 dark:text-neutral-500">
              <X className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function PricingFeatureComparison({
  tiers,
  billingPeriod,
}: {
  tiers: typeof pricingTiers;
  billingPeriod: 'monthly' | 'yearly';
}) {
  const comparisonRows = [
    { category: 'AI Search & Match', features: ['AI University Match', 'Program Deep-Dive', 'Side-by-Side Compare', 'Match Score Explanation'], free: [true, true, false, false], premium: [true, true, true, true], pro: [true, true, true, true] },
    { category: 'Documents & Applications', features: ['SOP Generator', 'LOR Builder', 'CV Optimizer', 'Document Validation', 'Application Tracker'], free: [true, false, false, false, true], premium: [true, true, true, true, true], pro: [true, true, true, true, true] },
    { category: 'Visa & Compliance', features: ['Document Checklist', 'Interview Simulator', 'Appointment Booking', 'Status Tracking'], free: [true, false, false, false], premium: [true, true, true, true], pro: [true, true, true, true] },
    { category: 'Finance & Budget', features: ['Cost Calculator', 'Loan Comparison', 'Forex Alerts', 'Blocked Account Compare', 'Budget Planner', 'Expense Tracker'], free: [true, false, false, false, false, false], premium: [true, true, true, true, true, true], pro: [true, true, true, true, true, true] },
    { category: 'Housing & Arrival', features: ['Housing Search', 'Fraud Detection', 'Contract Analyzer', 'Roommate Matching', 'Arrival Checklists'], free: [true, false, false, false, true], premium: [true, true, true, true, true], pro: [true, true, true, true, true] },
    { category: 'Academic & Career', features: ['AI Tutor', 'Exam Prep', 'Flashcards', 'Job Matching', 'Resume Optimizer', 'Salary Calculator'], free: [false, false, false, false, false, false], premium: [true, true, true, true, true, true], pro: [true, true, true, true, true, true] },
    { category: 'Support & Extras', features: ['Community Access', 'Email Support', 'Phone Support', 'Dedicated Consultant', 'Expert Review', 'SLA Guarantee'], free: [true, true, false, false, false, false], premium: [true, true, false, false, false, false], pro: [true, true, true, true, true, true] },
  ];

  return (
    <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-700">
      <table className="w-full" role="table">
        <thead>
          <tr className="bg-neutral-50 dark:bg-neutral-800/50 border-b border-neutral-200 dark:border-neutral-700">
            <th className="px-6 py-4 text-left font-semibold text-body-sm text-neutral-900 dark:text-neutral-50">Feature</th>
            {tiers.map((tier) => (
              <th key={tier.id} className="px-6 py-4 text-center font-semibold text-body-sm text-neutral-900 dark:text-neutral-50">
                {tier.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
          {comparisonRows.map((row) => (
            <React.Fragment key={row.category}>
              <tr>
                <td className="px-6 py-3 font-medium text-body-sm text-neutral-900 dark:text-neutral-50 bg-neutral-50/50 dark:bg-neutral-800/50" colSpan={4}>
                  {row.category}
                </td>
              </tr>
              {row.features.map((feature, index) => (
                <tr key={feature}>
                  <td className="px-6 py-3 text-body-sm text-neutral-600 dark:text-neutral-400">{feature}</td>
                  <td className="px-6 py-3 text-center">{row.free[index] ? <Check className="w-5 h-5 text-success-500 mx-auto" /> : <X className="w-5 h-5 text-neutral-300 dark:text-neutral-600 mx-auto" />}</td>
                  <td className="px-6 py-3 text-center">{row.premium[index] ? <Check className="w-5 h-5 text-success-500 mx-auto" /> : <X className="w-5 h-5 text-neutral-300 dark:text-neutral-600 mx-auto" />}</td>
                  <td className="px-6 py-3 text-center">{row.pro[index] ? <Check className="w-5 h-5 text-success-500 mx-auto" /> : <X className="w-5 h-5 text-neutral-300 dark:text-neutral-600 mx-auto" />}</td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
