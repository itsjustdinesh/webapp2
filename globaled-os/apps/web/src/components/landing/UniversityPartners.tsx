'use client';

import { cn } from '@/lib/utils/cn';

const universityPartners = [
  { id: 'tum', name: 'TUM', fullName: 'Technical University of Munich', logo: '🏫', tier: 'Strategic' },
  { id: 'rwth', name: 'RWTH', fullName: 'RWTH Aachen University', logo: '🏫', tier: 'Strategic' },
  { id: 'kit', name: 'KIT', fullName: 'Karlsruhe Institute of Technology', logo: '🏫', tier: 'Strategic' },
  { id: 'tu-berlin', name: 'TU Berlin', fullName: 'Technical University of Berlin', logo: '🏫', tier: 'Standard' },
  { id: 'hm-munich', name: 'HM Munich', fullName: 'Munich University of Applied Sciences', logo: '🏫', tier: 'Standard' },
  { id: 'fh-aachen', name: 'FH Aachen', fullName: 'Aachen University of Applied Sciences', logo: '🏫', tier: 'Standard' },
  { id: 'th-koeln', name: 'TH Köln', fullName: 'TH Köln University of Applied Sciences', logo: '🏫', tier: 'Standard' },
  { id: 'hs-mannheim', name: 'HS Mannheim', fullName: 'Mannheim University of Applied Sciences', logo: '🏫', tier: 'Standard' },
];

export function UniversityPartners() {
  return (
    <section id="partners" className="py-16 lg:py-20 border-y border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50" aria-labelledby="partners-heading">
      <div className="container-xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 id="partners-heading" className="font-display font-bold text-heading-xl text-neutral-900 dark:text-neutral-50 mb-2">
            Trusted by Leading Universities
          </h2>
          <p className="text-body-md text-neutral-600 dark:text-neutral-400">
            Official partnerships with Germany's top technical universities
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-60 hover:opacity-100 transition-opacity duration-300">
          {universityPartners.map((uni) => (
            <PartnerLogo key={uni.id} university={uni} />
          ))}
        </div>

        <p className="text-center text-body-sm text-neutral-500 dark:text-neutral-400 mt-8">
          50+ university partnerships across Germany, expanding to Europe
        </p>
      </div>
    </section>
  );
}

function PartnerLogo({ university }: { university: typeof universityPartners[0] }) {
  const tierColors = {
    Strategic: 'bg-primary-500/10 text-primary-600 dark:bg-primary-500/20 dark:text-primary-400 border-primary-200 dark:border-primary-800',
    Standard: 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700',
  };

  return (
    <div className="flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-300 hover:shadow-card hover:border-primary-300 dark:hover:border-primary-700" style={{ minWidth: '140px' }}>
      <div className="text-4xl">{university.logo}</div>
      <span className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50">{university.name}</span>
      <span className={cn('text-overline px-2 py-0.5 rounded-full', tierColors[university.tier as keyof typeof tierColors])}>
        {university.tier} Partner
      </span>
    </div>
  );
}