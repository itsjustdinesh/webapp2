'use client';

import { useState } from 'react';
import { Loader2, Search, Sparkles, CheckCircle2, ShieldCheck, Wallet, Home, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils/cn';

const demoExamples = [
  'I have 7.2 CGPA, IELTS 6.5, 2 years experience, ₹15 lakh budget',
  'I want to study Data Science in Germany under €20k total',
  'Which universities accept 6.5 CGPA for Mechanical Engineering?',
  'Compare blocked account providers for Indian students',
];

interface DemoResult {
  id: string;
  country: string;
  match: number;
  universities: Array<{ name: string; match: number; deadline: string }>;
  scholarships: number;
  cost: { best: number; expected: number; worst: number };
  visaProbability: number;
}

const mockResults: DemoResult = {
  id: 'demo-1',
  country: 'Germany',
  match: 87,
  universities: [
    { name: 'TUM M.Sc. Computer Science', match: 87, deadline: 'Jan 15' },
    { name: 'RWTH Aachen Data Science', match: 82, deadline: 'Feb 1' },
    { name: 'KIT Informatics', match: 78, deadline: 'Jan 31' },
  ],
  scholarships: 15,
  cost: { best: 38500, expected: 45200, worst: 56500 },
  visaProbability: 78,
};

export function InteractiveDemo() {
  const [query, setQuery] = useState(demoExamples[0]);
  const [results, setResults] = useState<DemoResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = () => {
    if (!query.trim() || isLoading) return;
    setIsLoading(true);
    setResults(null);
    setTimeout(() => {
      setResults(mockResults);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <section id="demo" className="py-20 lg:py-28 bg-neutral-50/50 dark:bg-neutral-900/50" aria-labelledby="demo-heading">
      <div className="container-xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="demo-heading" className="font-display font-bold text-display-md text-neutral-900 dark:text-neutral-50 mb-4">
            Try It Now: AI Search
          </h2>
          <p className="text-body-lg text-neutral-600 dark:text-neutral-400">
            Type your profile in plain English. Get personalized recommendations instantly.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Demo Interface */}
          <Card className="overflow-hidden">
            {/* Search Input */}
            <div className="p-6 lg:p-8 border-b border-neutral-200 dark:border-neutral-700">
              <label htmlFor="demo-search" className="sr-only">Describe your profile</label>
              <div className="flex gap-3">
                <input
                  id="demo-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="I have 7.2 CGPA, IELTS 6.5, 2 years experience, ₹15 lakh budget..."
                  className="flex-1 min-h-[80px] px-4 py-4 text-body-lg text-neutral-900 dark:text-neutral-50 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                  disabled={isLoading}
                />
                <Button
                  size="lg"
                  variant="primary"
                  onClick={handleSearch}
                  disabled={isLoading || !query.trim()}
                  className="h-fit px-6"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" aria-hidden="true" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" aria-hidden="true" />
                      Get Recommendations
                    </>
                  )}
                </Button>
              </div>

              {/* Example chips */}
              <div className="flex flex-wrap gap-2 mt-4" role="list" aria-label="Example queries">
                {demoExamples.map((example) => (
                  <button
                    key={example}
                    onClick={() => setQuery(example)}
                    disabled={isLoading}
                    className="px-3 py-1.5 text-body-xs text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 rounded-full hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    role="listitem"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="p-6 lg:p-8">
              {results && <DemoResults results={results} />}
              {!results && !isLoading && (
                <div className="text-center py-12 text-neutral-500 dark:text-neutral-400">
                  <Search className="w-12 h-12 mx-auto mb-4 opacity-50" aria-hidden="true" />
                  <p className="text-body-md">Enter your profile above to see AI recommendations</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

function DemoResults({ results }: { results: DemoResult }) {
  return (
    <div className="space-y-6 animate-in">
      {/* Country Match */}
      <div className="flex items-center justify-between p-4 bg-primary-50 dark:bg-primary-900/30 rounded-xl border border-primary-200 dark:border-primary-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-primary-500/10 flex items-center justify-center">
            <Sparkles className="w-7 h-7 text-primary-600 dark:text-primary-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-heading-md text-neutral-900 dark:text-neutral-50">
              Top Match: {results.country}
            </h3>
            <p className="text-body-sm text-neutral-600 dark:text-neutral-400">{results.match}% profile match</p>
          </div>
        </div>
        <div className="text-right">
          <div className="font-display font-bold text-display-sm text-primary-600 dark:text-primary-400">{results.match}%</div>
          <div className="text-overline text-primary-600 dark:text-primary-400">Match Score</div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={GraduationCap} label="Universities" value={results.universities.length} color="primary" />
        <MetricCard icon={Award} label="Scholarships" value={results.scholarships} color="accent" />
        <MetricCard icon={ShieldCheck} label="Visa Probability" value={`${results.visaProbability}%`} color="secondary" />
        <MetricCard icon={Wallet} label="Est. Cost" value={`€${results.cost.expected.toLocaleString()}`} color="success" />
      </div>

      {/* University Recommendations */}
      <div>
        <h4 className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50 mb-4">Top University Matches</h4>
        <div className="space-y-3">
          {results.universities.map((uni) => (
            <div key={uni.name} className="flex items-center justify-between p-4 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-700">
              <div className="flex-1 min-w-0">
                <h5 className="font-medium text-body-sm text-neutral-900 dark:text-neutral-50 truncate">{uni.name}</h5>
                <p className="text-body-xs text-neutral-500 dark:text-neutral-400">Deadline: {uni.deadline}</p>
              </div>
              <div className="text-right ml-4">
                <div className="font-display font-bold text-heading-sm text-primary-600 dark:text-primary-400">{uni.match}%</div>
                <div className="text-overline text-neutral-500 dark:text-neutral-400">Match</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="p-4 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700">
        <h4 className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50 mb-3">Cost Estimate (Total 2 Years)</h4>
        <div className="grid grid-cols-3 gap-4">
          <CostScenario label="Best Case" value={results.cost.best} color="success" />
          <CostScenario label="Expected" value={results.cost.expected} color="primary" />
          <CostScenario label="Worst Case" value={results.cost.worst} color="warning" />
        </div>
      </div>

      {/* Sources */}
      <div className="flex flex-wrap gap-2">
        <span className="text-body-xs text-neutral-500 dark:text-neutral-400">Sources:</span>
        <Badge variant="outline" size="xs">DAAD</Badge>
        <Badge variant="outline" size="xs">University Websites</Badge>
        <Badge variant="outline" size="xs">Numbeo</Badge>
        <Badge variant="outline" size="xs">Auswärtiges Amt</Badge>
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, color }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string | number; color: string }) {
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-700 text-center">
      <Icon className={cn('w-6 h-6 mx-auto mb-2', `text-${color}-600 dark:text-${color}-400`)} aria-hidden="true" />
      <div className="font-display font-bold text-heading-lg text-neutral-900 dark:text-neutral-50">{value}</div>
      <div className="text-overline text-neutral-500 dark:text-neutral-400">{label}</div>
    </div>
  );
}

function CostScenario({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="text-center p-3 rounded-lg" style={{ backgroundColor: `var(--color-${color}-50)` }}>
      <div className="text-overline text-neutral-500 dark:text-neutral-400 mb-1">{label}</div>
      <div className="font-display font-bold text-heading-lg" style={{ color: `var(--color-${color}-600)` }}>
        €{value.toLocaleString()}
      </div>
    </div>
  );
}