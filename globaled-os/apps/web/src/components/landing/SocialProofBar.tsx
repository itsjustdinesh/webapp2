'use client';

import { cn } from '@/lib/utils/cn';

const metrics = [
  { value: '10K+', label: 'Active Students' },
  { value: '95%', label: 'Visa Success Rate' },
  { value: '500+', label: 'Universities' },
  { value: '€2M+', label: 'Saved in Costs' },
];

export function SocialProofBar() {
  return (
    <section className="py-12 border-y border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50" aria-label="Key metrics">
      <div className="container-xl mx-auto px-6">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="font-display font-bold text-display-sm text-neutral-900 dark:text-neutral-50">
                {metric.value}
              </dt>
              <dd className="text-body-sm text-neutral-600 dark:text-neutral-400 mt-1">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}