'use client';

import { Sparkles, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const chaosTools = [
  { name: 'University Search', pain: 'Hours comparing 50+ sites', icon: '🔍' },
  { name: 'Program Matching', pain: 'Manual eligibility checks', icon: '📋' },
  { name: 'SOP Writing', pain: 'Weeks drafting, no guidance', icon: '✍️' },
  { name: 'LOR Management', pain: 'Chasing recommenders', icon: '📨' },
  { name: 'Document Prep', pain: 'Scattered files, no validation', icon: '📄' },
  { name: 'Application Tracking', pain: 'Spreadsheets that break', icon: '📊' },
  { name: 'Visa Checklist', pain: 'Outdated embassy requirements', icon: '🛂' },
  { name: 'Interview Prep', pain: 'No practice, high anxiety', icon: '🎭' },
  { name: 'Blocked Account', pain: 'Hidden fees, slow setup', icon: '💰' },
  { name: 'Forex Transfer', pain: 'Bad rates, €200+ lost', icon: '💱' },
  { name: 'Housing Search', pain: 'Scams, no verification', icon: '🏠' },
  { name: 'Insurance Compare', pain: 'Confusing policies', icon: '🏥' },
  { name: 'Flight Booking', pain: 'No student fares shown', icon: '✈️' },
  { name: 'Arrival Tasks', pain: 'Missed deadlines, fines', icon: '📅' },
  { name: 'Career Prep', pain: 'Generic advice, no matches', icon: '💼' },
];

const platformFeatures = [
  { id: 'search', name: 'AI University Match', desc: '12 agents analyze your profile in seconds', icon: Sparkles, color: 'primary' },
  { id: 'sop', name: 'SOP & Document AI', desc: 'Generate, refine, validate in minutes', icon: Sparkles, color: 'secondary' },
  { id: 'visa', name: 'Visa Interview Simulator', desc: 'Practice with AI, get scored feedback', icon: Sparkles, color: 'accent' },
  { id: 'finance', name: 'Smart Finance Tools', desc: 'Calculators, comparisons, budget tracker', icon: Sparkles, color: 'warning' },
  { id: 'housing', name: 'Verified Housing', desc: 'Fraud detection, contract analyzer', icon: Sparkles, color: 'success' },
  { id: 'career', name: 'Career Launchpad', desc: 'Job matching, resume optimizer, prep', icon: Sparkles, color: 'primary' },
];

export function ProblemSolution() {
  return (
    <section id="problem-solution" className="py-20 lg:py-28" aria-labelledby="problem-solution-heading">
      <div className="container-xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="problem-solution-heading" className="font-display font-bold text-display-md text-neutral-900 dark:text-neutral-50 mb-4">
            Why students choose GlobalEd OS
          </h2>
          <p className="text-body-lg text-neutral-600 dark:text-neutral-400">
            The old way: 15+ disconnected tools, missed deadlines, visa anxiety, wasted money.
            <br />The GlobalEd way: One intelligent platform that does it all.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Before: The Chaos */}
          <div className="relative">
            <h3 className="font-display font-semibold text-heading-lg text-neutral-900 dark:text-neutral-50 mb-6">
              Before GlobalEd OS: The Chaos
            </h3>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-4">
              {chaosTools.map((tool, index) => (
                <div key={tool.name} className="flex items-start gap-3 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border border-neutral-200 dark:border-neutral-700">
                  <span className="text-2xl flex-shrink-0">{tool.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50">{tool.name}</h4>
                    <p className="text-body-xs text-error-600 dark:text-error-400 mt-0.5">{tool.pain}</p>
                  </div>
                  <X className="w-5 h-5 text-error-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>

          {/* After: GlobalEd OS */}
          <div className="relative bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-2xl p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="font-display font-semibold text-heading-lg text-neutral-900 dark:text-neutral-50">
                After GlobalEd OS: One Platform
              </h3>
            </div>

            <div className="space-y-4">
              {platformFeatures.map((feature, index) => (
                <div key={feature.id} className="flex items-start gap-3 p-4 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-subtle">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', `bg-${feature.color}-50 dark:bg-${feature.color}-900/30`)}>
                    <feature.icon className={cn('w-5 h-5', `text-${feature.color}-600 dark:text-${feature.color}-400`)} aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50">{feature.name}</h4>
                    <p className="text-body-xs text-neutral-600 dark:text-neutral-400 mt-0.5">{feature.desc}</p>
                  </div>
                  <Check className={cn('w-5 h-5 flex-shrink-0 mt-0.5', `text-${feature.color}-500`)} aria-hidden="true" />
                </div>
              ))}
            </div>

            {/* Dashboard Preview */}
            <div className="mt-8 relative">
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden shadow-elevated">
                <div className="px-4 py-3 bg-neutral-100 dark:bg-neutral-800 flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-700">
                  <div className="w-3 h-3 rounded-full bg-error-500" />
                  <div className="w-3 h-3 rounded-full bg-warning-500" />
                  <div className="w-3 h-3 rounded-full bg-success-500" />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50">Overall Progress</span>
                    <span className="font-display font-bold text-heading-sm text-primary-600 dark:text-primary-400">67%</span>
                  </div>
                  <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" style={{ width: '67%' }} />
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3 bg-primary-50 dark:bg-primary-900/30 rounded-lg">
                      <div className="font-display font-bold text-heading-lg text-primary-600 dark:text-primary-400">3</div>
                      <div className="text-overline text-primary-600 dark:text-primary-400">Applications</div>
                    </div>
                    <div className="p-3 bg-secondary-50 dark:bg-secondary-900/30 rounded-lg">
                      <div className="font-display font-bold text-heading-lg text-secondary-600 dark:text-secondary-400">80%</div>
                      <div className="text-overline text-secondary-600 dark:text-secondary-400">Visa Ready</div>
                    </div>
                    <div className="p-3 bg-accent-50 dark:bg-accent-900/30 rounded-lg">
                      <div className="font-display font-bold text-heading-lg text-accent-600 dark:text-accent-400">€42k</div>
                      <div className="text-overline text-accent-600 dark:text-accent-400">Budget Used</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}