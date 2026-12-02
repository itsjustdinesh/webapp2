'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react';

export function FinalCTA() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden" aria-labelledby="final-cta-heading">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700" />
      <div className="absolute inset-0 bg-[url('/patterns/grid.svg')] opacity-5" />

      <div className="container-xl mx-auto px-6 relative text-center">
        <h2 id="final-cta-heading" className="font-display font-bold text-display-md text-white mb-6">
          Ready to Start Your Journey?
        </h2>
        <p className="text-body-xl text-primary-100 mb-10 max-w-2xl mx-auto">
          Join 10,000+ students who trust GlobalEd OS. Free to start. Cancel anytime.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="xl" variant="secondary" className="w-full sm:w-auto min-w-[220px] bg-white text-primary-600 hover:bg-primary-50">
            <Link href="/sign-up?redirect=/onboarding">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="xl" variant="ghost" className="w-full sm:w-auto min-w-[220px] text-white border-white/30 hover:bg-white/10">
            <Link href="#demo">Try AI Demo First</Link>
          </Button>
        </div>

        <p className="mt-6 text-body-sm text-primary-200">
          No credit card required · 14-day free trial of Premium · GDPR & DPDP compliant
        </p>
      </div>
    </section>
  );
}