'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, CheckCircle2, MapPin, Award, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils/cn';

const studentStories = [
  {
    id: '1',
    name: 'Priya Sharma',
    program: 'M.Sc. Computer Science',
    university: 'Technical University of Munich',
    intake: 'Winter 2024',
    outcome: 'Admitted + DAAD Scholarship',
    quote: 'GlobalEd OS saved me months of research. The AI matched me to TUM perfectly, generated my SOP in 30 minutes, and the visa simulator gave me the confidence to ace my interview.',
    visaSuccessRate: 100,
    timeToAdmit: 3,
    scholarshipAmount: 12000,
    savings: 2.5,
  },
  {
    id: '2',
    name: 'Rahul Kumar',
    program: 'M.Sc. Data Engineering',
    university: 'RWTH Aachen',
    intake: 'Summer 2024',
    outcome: 'Admitted + Deutschlandstipendium',
    quote: 'The finance calculator showed me exactly what I\'d spend. The blocked account comparison saved me €89 in setup fees, and the forex alerts helped me transfer at the best rate.',
    visaSuccessRate: 100,
    timeToAdmit: 4,
    scholarshipAmount: 3600,
    savings: 1.8,
  },
  {
    id: '3',
    name: 'Ananya Patel',
    program: 'M.Sc. Robotics & AI',
    university: 'Karlsruhe Institute of Technology',
    intake: 'Winter 2024',
    outcome: 'Admitted + TUM Scholarship',
    quote: 'I was overwhelmed with 15 different tools before. GlobalEd OS brought everything together. The housing fraud detector saved me from a scam listing, and the contract analyzer caught unfair clauses.',
    visaSuccessRate: 100,
    timeToAdmit: 2,
    scholarshipAmount: 4000,
    savings: 3.2,
  },
];

const videoTestimonials = [
  { id: '1', name: 'Priya S.', role: 'TUM CS Student', videoUrl: '#', thumbnail: '/thumbnails/priya.jpg' },
  { id: '2', name: 'Rahul K.', role: 'RWTH Data Science', videoUrl: '#', thumbnail: '/thumbnails/rahul.jpg' },
  { id: '3', name: 'Ananya P.', role: 'KIT Robotics', videoUrl: '#', thumbnail: '/thumbnails/ananya.jpg' },
];

export function StudentStories() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % studentStories.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + studentStories.length) % studentStories.length);

  return (
    <section id="stories" className="py-20 lg:py-28" aria-labelledby="stories-heading">
      <div className="container-xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="stories-heading" className="font-display font-bold text-display-md text-neutral-900 dark:text-neutral-50 mb-4">
            Real Students. Real Results.
          </h2>
          <p className="text-body-lg text-neutral-600 dark:text-neutral-400">
            Hear from students who made their study abroad dreams a reality with GlobalEd OS.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Carousel */}
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {studentStories.map((story) => (
                <div key={story.id} className="w-full flex-shrink-0 px-4">
                  <StudentStoryCard story={story} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 lg:-translate-x-6 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-full shadow-card hover:shadow-elevated"
            onClick={prev}
            aria-label="Previous story"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 lg:translate-x-6 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-full shadow-card hover:shadow-elevated"
            onClick={next}
            aria-label="Next story"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {studentStories.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  'w-2 h-2 rounded-full transition-all',
                  index === currentIndex
                    ? 'bg-primary-500 w-6'
                    : 'bg-neutral-300 dark:bg-neutral-600 hover:bg-primary-300 dark:hover:bg-primary-700'
                )}
                aria-label={`Go to story ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Video Testimonials */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoTestimonials.map((video) => (
            <VideoTestimonialCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StudentStoryCard({ story }: { story: typeof studentStories[0] }) {
  return (
    <Card className="h-full">
      <div className="p-6 border-b border-neutral-200 dark:border-neutral-700">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-semibold text-heading-sm">
            {story.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50">{story.name}</p>
            <p className="text-body-sm text-neutral-500 dark:text-neutral-400">
              {story.program} at {story.university}
            </p>
          </div>
        </div>

        {/* Outcome Badges */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="success" size="sm">{story.outcome}</Badge>
          <Badge variant="outline" size="sm">{story.intake}</Badge>
          <Badge variant="outline" size="sm">₹{story.savings}L saved</Badge>
        </div>
      </div>

      {/* Quote */}
      <div className="flex-1 p-6">
        <blockquote className="text-body-md text-neutral-700 dark:text-neutral-300 leading-relaxed italic">
          &ldquo;{story.quote}&rdquo;
        </blockquote>
      </div>

      {/* Metrics */}
      <div className="p-6 border-t border-neutral-200 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/50">
        <dl className="grid grid-cols-3 gap-4 text-center">
          <div>
            <dt className="font-display font-bold text-heading-lg text-primary-500">{story.visaSuccessRate}%</dt>
            <dd className="text-overline text-neutral-500 dark:text-neutral-400">Visa Success</dd>
          </div>
          <div>
            <dt className="font-display font-bold text-heading-lg text-primary-500">{story.timeToAdmit}mo</dt>
            <dd className="text-overline text-neutral-500 dark:text-neutral-400">Time to Admit</dd>
          </div>
          <div>
            <dt className="font-display font-bold text-heading-lg text-primary-500">{story.scholarshipAmount}€</dt>
            <dd className="text-overline text-neutral-500 dark:text-neutral-400">Scholarship</dd>
          </div>
        </dl>
      </div>
    </Card>
  );
}

function VideoTestimonialCard({ video }: { video: typeof videoTestimonials[0] }) {
  return (
    <Card variant="interactive" className="overflow-hidden">
      <div className="relative aspect-video bg-neutral-200 dark:bg-neutral-800">
        <div className="absolute inset-0 flex items-center justify-center">
          <Button variant="secondary" size="xl" className="w-16 h-16 rounded-full">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </Button>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex justify-between">
          <Badge variant="success" size="sm">Watch Story</Badge>
          <span className="text-body-xs text-white/80 bg-neutral-900/50 px-2 py-1 rounded">5:23</span>
        </div>
      </div>
      <div className="p-4">
        <p className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50">{video.name}</p>
        <p className="text-body-sm text-neutral-500 dark:text-neutral-400">{video.role}</p>
      </div>
    </Card>
  );
}