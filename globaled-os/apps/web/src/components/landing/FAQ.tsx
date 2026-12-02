'use client';

import { Accordion } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Link } from 'react';

const faqItems = [
  {
    question: 'What makes GlobalEd OS different from other study abroad platforms?',
    answer: (
      <p>
        GlobalEd OS is the only platform that combines <strong>12 specialized AI agents</strong> with a complete journey from dream to graduation.
        Unlike generic chatbots or simple aggregators, each agent is an expert in its domain — Admissions, Visa, Finance, Housing, Career, and more.
        Our Master Orchestrator routes your questions to the right agents and synthesizes coherent, cited answers.
      </p>
    ),
  },
  {
    question: 'Is GlobalEd OS really free to start?',
    answer: (
      <p>
        Yes! Our <strong>Free tier</strong> includes AI university matching (3 searches/month), basic SOP generator (1 draft), visa document checklist,
        cost calculator, housing search, and community access — no credit card required. You can upgrade to Premium (€19/mo) or Pro (€49/mo)
        when you need unlimited AI power and advanced features.
      </p>
    ),
  },
  {
    question: 'How accurate are the AI recommendations?',
    answer: (
      <p>
        Our AI agents are trained on <strong>verified data from DAAD, university websites, government portals, and 10,000+ student outcomes</strong>.
        Match scores are calculated using 50+ factors including academic profile, language scores, budget, and program requirements.
        We show confidence levels and cite sources for every recommendation. The visa success probability model has 94% accuracy on historical data.
      </p>
    ),
  },
  {
    question: 'Can I use GlobalEd OS for countries other than Germany?',
    answer: (
      <p>
        Currently, our <strong>primary focus is Germany</strong> — the #1 destination for Indian Master's students with 90%+ visa success.
        We have deep integrations with German universities, blocked account providers, embassies, and local services.
        Ireland, Netherlands, and Canada support is on our roadmap for 2027. The AI can still give general guidance for other countries.
      </p>
    ),
  },
  {
    question: 'How does the Visa Interview Simulator work?',
    answer: (
      <p>
        The simulator uses <strong>AI voice/video interaction</strong> to conduct realistic practice interviews based on your specific profile,
        university, and program. It covers Study Plan, Finances, Return Intent, and Program Fit categories. After each session,
        you get a detailed score (0-100), feedback on weak areas, and suggested improvements. Unlimited sessions on Premium/Pro.
      </p>
    ),
  },
  {
    question: 'Is my personal data secure?',
    answer: (
      <p>
        Absolutely. We are <strong>GDPR (EU) and DPDP (India) compliant</strong>. Data is encrypted at rest (AES-256) and in transit (TLS 1.3).
        We use field-level encryption for PII. You own your data — export or delete anytime. We never sell data to third parties.
        Our infrastructure runs in EU data centers (Frankfurt) with SOC 2 Type II certification.
      </p>
    ),
  },
  {
    question: 'What if I need human help?',
    answer: (
      <p>
        <strong>Premium</strong> includes priority email support (4-hour response). <strong>Pro</strong> adds phone, WhatsApp, and dedicated consultant access
        with application review by experts. All tiers have access to our community of 10,000+ students and alumni mentors.
        You can also book 1:1 sessions with verified consultants through our marketplace.
      </p>
    ),
  },
  {
    question: 'Can I get a refund if I\'m not satisfied?',
    answer: (
      <p>
        Yes. <strong>Premium has a 14-day free trial</strong> — cancel anytime during trial, no charge. After trial, monthly plans can be cancelled
        anytime with access until the end of the billing period. Yearly plans offer pro-rata refunds for unused months.
        No questions asked — just contact support.
      </p>
    ),
  },
  {
    question: 'How do scholarship matches work?',
    answer: (
      <p>
        Our <strong>Scholarship AI</strong> analyzes your profile (nationality, academics, field, university, financial need) against 500+ scholarships.
        It calculates eligibility percentage, auto-fills application forms where possible, tracks deadlines, and guides essay writing.
        On average, Premium users discover 15+ eligible scholarships worth €5,000–€50,000+ per year.
      </p>
    ),
  },
  {
    question: 'What happens after I graduate?',
    answer: (
      <p>
        GlobalEd OS continues through <strong>Stage 11: Graduation</strong>. We track your Blue Card eligibility (salary threshold, job changes),
        Permanent Residency pathway (C1 German, pension contributions, years), tax optimization (German + Indian DTAA),
        family reunification, and citizenship timeline. Many alumni use us for career moves and family visas years after graduation.
      </p>
    ),
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-neutral-50/50 dark:bg-neutral-900/50" aria-labelledby="faq-heading">
      <div className="container-xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="faq-heading" className="font-display font-bold text-display-md text-neutral-900 dark:text-neutral-50 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-body-lg text-neutral-600 dark:text-neutral-400">
            Everything you need to know about GlobalEd OS
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion items={faqItems} />
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <p className="text-body-md text-neutral-600 dark:text-neutral-400 mb-4">
            Didn't find your answer?
          </p>
          <Button asChild variant="primary" size="lg">
            <Link href="/contact">Contact Support</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}