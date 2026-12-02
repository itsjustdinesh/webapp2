'use client';

import { Brain, Check, GraduationCap, ShieldCheck, Wallet, Home, Briefcase, Plane, MapPin, BookOpen, Award, Users, Calculator } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const aiAgents = [
  { id: 'admissions', name: 'Admissions AI', description: 'Matches you to programs, predicts acceptance probability, identifies gaps', icon: GraduationCap, color: 'primary', features: ['Profile analysis', 'University matching', 'Acceptance prediction', 'Gap identification'] },
  { id: 'visa', name: 'Visa AI', description: 'Generates checklists, validates documents, simulates interviews', icon: ShieldCheck, color: 'secondary', features: ['Dynamic checklists', 'Document validation', 'Interview simulation', 'Appointment alerts'] },
  { id: 'finance', name: 'Finance AI', description: 'Calculates costs, compares loans, optimizes forex, builds budgets', icon: Wallet, color: 'accent', features: ['Cost scenarios', 'Loan comparison', 'Forex optimization', 'Budget tracking'] },
  { id: 'housing', name: 'Housing AI', description: 'Detects fraud, analyzes contracts, matches roommates, scores neighborhoods', icon: Home, color: 'success', features: ['Fraud detection', 'Contract analysis', 'Roommate matching', 'Neighborhood scores'] },
  { id: 'career', name: 'Career AI', description: 'Matches jobs, optimizes resumes, prepares interviews, calculates salaries', icon: Briefcase, color: 'warning', features: ['Job matching', 'Resume optimizer', 'Interview prep', 'Salary calculator'] },
  { id: 'travel', name: 'Travel AI', description: 'Finds student flights, generates packing lists, creates airport guides', icon: Plane, color: 'primary', features: ['Student fares', 'Packing generator', 'Airport guides', 'SIM comparison'] },
  { id: 'academic', name: 'Academic AI', description: 'Plans timetables, tutors courses, creates flashcards, assists research', icon: BookOpen, color: 'secondary', features: ['Timetable planner', 'AI tutor', 'Flashcards', 'Research assistant'] },
  { id: 'scholarship', name: 'Scholarship AI', description: 'Finds eligible scholarships, auto-fills applications, tracks deadlines', icon: Award, color: 'accent', features: ['Eligibility matching', 'Auto-fill forms', 'Deadline tracking', 'Essay guidance'] },
  { id: 'language', name: 'Language AI', description: 'German practice, visa interview prep, academic writing, translation', icon: Users, color: 'success', features: ['German tutor', 'Interview practice', 'Writing assistant', 'Translation'] },
  { id: 'legal', name: 'Legal AI', description: 'Explains visa law, rental rights, work regulations, tax obligations', icon: Calculator, color: 'warning', features: ['Visa law guide', 'Rental rights', 'Work regulations', 'Tax explained'] },
  { id: 'insurance', name: 'Insurance AI', description: 'Compares health/travel/liability plans, explains coverage, helps enroll', icon: ShieldCheck, color: 'primary', features: ['Plan comparison', 'Coverage explainer', 'Enrollment help', 'Claims guide'] },
  { id: 'tax', name: 'Tax AI', description: 'Estimates German tax, optimizes DTAA benefits, files returns', icon: Calculator, color: 'secondary', features: ['Tax estimation', 'DTAA optimization', 'Return filing', 'Annual planning'] },
];

export function AIFeatures() {
  return (
    <section id="ai-features" className="py-20 lg:py-28" aria-labelledby="ai-features-heading">
      <div className="container-xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="ai-features-heading" className="font-display font-bold text-display-md text-neutral-900 dark:text-neutral-50 mb-4">
            12 Specialized AI Agents
          </h2>
          <p className="text-body-lg text-neutral-600 dark:text-neutral-400">
            Each agent is an expert in its domain — not a generic chatbot.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiAgents.map((agent) => (
            <AIAgentCard key={agent.id} agent={agent} />
          ))}
        </div>

        {/* Orchestrator Highlight */}
        <div className="mt-16">
          <AIAgentCard
            agent={{
              id: 'orchestrator',
              name: 'Master Orchestrator',
              description: 'Routes your questions to the right agents, combines their insights, and gives you one coherent answer with citations.',
              icon: Brain,
              color: 'primary',
              features: ['Intent classification', 'Multi-agent coordination', 'Response synthesis', 'Context preservation'],
            }}
            isPrimary
          />
        </div>
      </div>
    </section>
  );
}

function AIAgentCard({ agent, isPrimary = false }: { agent: typeof aiAgents[0]; isPrimary?: boolean }) {
  const Icon = agent.icon;
  return (
    <article className={cn(
      'relative bg-white dark:bg-neutral-900 rounded-xl p-6 lg:p-8 shadow-subtle border border-neutral-200 dark:border-neutral-700 transition-all duration-200',
      isPrimary && 'border-2 border-primary-500 dark:border-primary-500 shadow-card'
    )}>
      {isPrimary && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-500 text-white text-overline font-semibold rounded-full">
          Core Intelligence
        </div>
      )}

      <div className={cn('w-14 h-14 rounded-xl flex items-center justify-center mb-4', `bg-${agent.color}-50 dark:bg-${agent.color}-900/30`)}>
        <Icon className={cn('w-7 h-7', `text-${agent.color}-600 dark:text-${agent.color}-400`)} aria-hidden="true" />
      </div>

      <h3 className="font-display font-semibold text-heading-md text-neutral-900 dark:text-neutral-50 mb-2">
        {agent.name}
      </h3>
      <p className="text-body-sm text-neutral-600 dark:text-neutral-400 mb-4">
        {agent.description}
      </p>

      <ul className="space-y-2" role="list">
        {agent.features.map((feature) => (
          <li key={feature} className={cn('flex items-center gap-2 text-body-sm text-neutral-600 dark:text-neutral-400', `text-${agent.color}-600 dark:text-${agent.color}-400`)}>
            <Check className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}