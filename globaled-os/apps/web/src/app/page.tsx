import {
  Header,
  Hero,
  SocialProofBar,
  ProblemSolution,
  JourneyTimeline,
  AIFeatures,
  InteractiveDemo,
  StudentStories,
  UniversityPartners,
  Pricing,
  FAQ,
  FinalCTA,
  Footer,
} from '@/components/landing';

export default function LandingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <SocialProofBar />
        <ProblemSolution />
        <JourneyTimeline />
        <AIFeatures />
        <InteractiveDemo />
        <StudentStories />
        <UniversityPartners />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}