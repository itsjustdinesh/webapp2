'use client';

import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const journeyStages = [
  { id: 'dream', name: 'Dream', shortName: 'Dream', description: 'Discover your ideal study destination', color: 'primary', icon: '🎯', features: ['Country comparison', 'Budget planning', 'Career outcomes'] },
  { id: 'select', name: 'Select', shortName: 'Select', description: 'Find and compare universities', color: 'primary', icon: '🏫', features: ['AI match scoring', 'Program deep-dive', 'Side-by-side compare'] },
  { id: 'apply', name: 'Apply', shortName: 'Apply', description: 'Create winning applications', color: 'secondary', icon: '📝', features: ['SOP generator', 'LOR builder', 'CV optimizer'] },
  { id: 'visa', name: 'Visa', shortName: 'Visa', description: 'Navigate visa with confidence', color: 'secondary', icon: '🛂', features: ['Document checklist', 'Interview simulator', 'Appointment booking'] },
  { id: 'finance', name: 'Finance', shortName: 'Finance', description: 'Plan and optimize costs', color: 'accent', icon: '💰', features: ['Cost calculator', 'Loan comparison', 'Forex alerts'] },
  { id: 'housing', name: 'Housing', shortName: 'Housing', description: 'Secure verified accommodation', color: 'accent', icon: '🏠', features: ['Fraud detection', 'Contract analyzer', 'Roommate matching'] },
  { id: 'travel', name: 'Travel', shortName: 'Travel', description: 'Plan your move seamlessly', color: 'success', icon: '✈️', features: ['Flight finder', 'Packing lists', 'Airport guides'] },
  { id: 'arrival', name: 'Arrival', shortName: 'Arrival', description: 'First 30 days sorted', color: 'success', icon: '📍', features: ['Anmeldung guide', 'Bank setup', 'Insurance enrollment'] },
  { id: 'academic', name: 'Academic', shortName: 'Academic', description: 'Excel in your studies', color: 'warning', icon: '🎓', features: ['Timetable planner', 'AI tutor', 'Exam prep'] },
  { id: 'career', name: 'Career', shortName: 'Career', description: 'Launch your career in Europe', color: 'warning', icon: '💼', features: ['Job matching', 'Resume optimizer', 'Salary calculator'] },
  { id: 'graduation', name: 'Graduation', shortName: 'Graduation', description: 'Build your future in Europe', color: 'primary', icon: '🎓', features: ['Blue Card tracker', 'PR pathway', 'Family reunion'] },
];

export function JourneyTimeline() {
  return (
    <section id="journey" className="py-20 lg:py-28 bg-neutral-50/50 dark:bg-neutral-900/50" aria-labelledby="journey-heading">
      <div className="container-xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="journey-heading" className="font-display font-bold text-display-md text-neutral-900 dark:text-neutral-50 mb-4">
            Every Stage. One Platform.
          </h2>
          <p className="text-body-lg text-neutral-600 dark:text-neutral-400">
            From the day you dream of studying abroad until years after graduation.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-primary-400 to-primary-200 dark:from-primary-800 dark:via-primary-600 dark:to-primary-800" />

          <div className="space-y-8 lg:space-y-12">
            {journeyStages.map((stage, index) => (
              <JourneyStageCard key={stage.id} stage={stage} index={index} isLast={index === journeyStages.length - 1} />
            ))}
          </div>
        </div>

        {/* Mobile: Horizontal Scroll */}
        <div className="lg:hidden">
          <JourneyMobileCarousel stages={journeyStages} />
        </div>
      </div>
    </section>
  );
}

function JourneyStageCard({ stage, index, isLast }: { stage: typeof journeyStages[0]; index: number; isLast: boolean }) {
  return (
    <div className="relative lg:w-1/2 lg:pr-12" style={{ '--stage-color': `var(--color-${stage.color}-500)` }}>
      {/* Stage Number */}
      <div className="absolute lg:absolute lg:right-0 lg:top-2 lg:translate-x-1/2 w-12 h-12 rounded-full bg-white dark:bg-neutral-900 border-2 border-current flex items-center justify-center z-10 shadow-card">
        <span className="font-display font-bold text-heading-md text-current">{index + 1}</span>
      </div>

      {/* Connecting Line (mobile) */}
      <div className="lg:hidden absolute left-6 top-12 bottom-0 w-0.5 bg-neutral-200 dark:bg-neutral-700" aria-hidden="true" />

      {/* Content */}
      <div className={cn(
        'lg:pr-4 bg-white dark:bg-neutral-900 rounded-xl p-6 lg:p-8 shadow-subtle border border-neutral-200 dark:border-neutral-700 hover:shadow-card transition-shadow relative z-10',
        index % 2 === 0 ? 'lg:pl-12 lg:text-right' : 'lg:pr-12'
      )}>
        {/* Stage Icon */}
        <div className={cn('w-14 h-14 rounded-xl bg-[var(--stage-color)]/10 flex items-center justify-center mb-4', index % 2 === 0 ? 'ml-auto' : '')}>
          <span className="text-3xl" aria-hidden="true">{stage.icon}</span>
        </div>

        {/* Stage Info */}
        <h3 className="font-display font-semibold text-heading-md text-neutral-900 dark:text-neutral-50 mb-2">
          {stage.name}
        </h3>
        <p className="text-body-sm text-neutral-600 dark:text-neutral-400 mb-4">
          {stage.description}
        </p>

        {/* Key Features */}
        <ul className="space-y-2 mb-6" role="list">
          {stage.features.map((feature) => (
            <li key={feature} className={cn('flex items-center gap-2 text-body-sm text-neutral-600 dark:text-neutral-400', index % 2 === 0 ? 'justify-end' : '')}>
              <Check className="w-4 h-4 flex-shrink-0" style={{ color: `var(--color-${stage.color}-500)` }} aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className={cn('w-full', index % 2 === 0 ? 'flex justify-end' : '')}>
          <a
            href={`/journey/stage/${stage.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-current text-current font-medium text-body-sm hover:bg-current hover:text-white transition-colors"
          >
            Explore {stage.name}
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

function JourneyMobileCarousel({ stages }: { stages: typeof journeyStages }) {
  return (
    <div className="overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
      <div className="flex gap-4 min-w-max">
        {stages.map((stage, index) => (
          <div key={stage.id} className="w-72 flex-shrink-0">
            <div className="bg-white dark:bg-neutral-900 rounded-xl p-6 shadow-subtle border border-neutral-200 dark:border-neutral-700 h-full">
              <div className="w-14 h-14 rounded-xl bg-[var(--stage-color)]/10 flex items-center justify-center mb-4 mx-auto" style={{ '--stage-color': `var(--color-${stage.color}-500)` }}>
                <span className="text-3xl" aria-hidden="true">{stage.icon}</span>
              </div>
              <h3 className="font-display font-semibold text-heading-md text-neutral-900 dark:text-neutral-50 mb-2 text-center">
                {stage.name}
              </h3>
              <p className="text-body-sm text-neutral-600 dark:text-neutral-400 mb-4 text-center">
                {stage.description}
              </p>
              <ul className="space-y-2 mb-6" role="list">
                {stage.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-body-sm text-neutral-600 dark:text-neutral-400 justify-center">
                    <Check className="w-4 h-4 flex-shrink-0" style={{ color: `var(--color-${stage.color}-500)` }} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={`/journey/stage/${stage.id}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border-2 border-current text-current font-medium text-body-sm hover:bg-current hover:text-white transition-colors"
                style={{ '--stage-color': `var(--color-${stage.color}-500)` }}
              >
                Explore
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}