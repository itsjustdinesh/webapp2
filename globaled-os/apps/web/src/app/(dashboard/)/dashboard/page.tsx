'use client';

import { Sun, Calendar, AlertTriangle, FileText, ShieldCheck, Wallet, Home, Briefcase, GraduationCap, Brain, Check, ChevronRight, ExternalLink, Clock, MapPin, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress, CircularProgress } from '@/components/ui/progress';
import { cn } from '@/lib/utils/cn';

const todayTasks = [
  { id: '1', title: 'Submit TUM application', priority: 'CRITICAL' as const, dueDate: new Date(), stage: 3, description: 'Complete all documents and submit before deadline' },
  { id: '2', title: 'Upload IELTS certificate', priority: 'HIGH' as const, dueDate: new Date(Date.now() + 86400000), stage: 3, description: 'Required for TUM application' },
  { id: '3', title: 'Book visa appointment', priority: 'MEDIUM' as const, dueDate: new Date(Date.now() + 3 * 86400000), stage: 4, description: 'Berlin embassy - check available slots' },
];

const upcomingDeadlines = [
  { id: '1', title: 'Visa Appointment', type: 'Visa', date: new Date(Date.now() + 12 * 86400000), description: 'Berlin Embassy - Student Visa', url: '/visa/appointment' },
  { id: '2', title: 'DAAD Scholarship', type: 'Scholarship', date: new Date(Date.now() + 17 * 86400000), description: 'EPOS Program - Online Application', url: '/scholarships/daad-epos' },
  { id: '3', title: 'RWTH Deadline', type: 'Application', date: new Date(Date.now() + 28 * 86400000), description: 'M.Sc. Data Science - Winter 2025', url: '/universities/rwth/programs/data-science' },
];

const criticalPath = [
  { id: '1', title: 'Submit TUM application', daysLeft: 0, type: 'Application' },
  { id: '2', title: 'Book visa appointment', daysLeft: 3, type: 'Visa' },
  { id: '3', title: 'Blocked account proof', daysLeft: 7, type: 'Finance' },
  { id: '4', title: 'Attend visa interview', daysLeft: 14, type: 'Visa' },
];

const applicationStats = [
  { label: 'Submitted', value: '3' },
  { label: 'In Progress', value: '2' },
  { label: 'Interviews', value: '1' },
  { label: 'Offers', value: '0' },
];

const visaStats = [
  { label: 'Documents', value: '80%' },
  { label: 'Appointment', value: 'Booked' },
  { label: 'Insurance', value: 'Active' },
  { label: 'Blocked Acct', value: 'Pending' },
];

const financeStats = [
  { label: 'Budget', value: '€50k' },
  { label: 'Spent', value: '€12.5k' },
  { label: 'Remaining', value: '€37.5k' },
  { label: 'Monthly Avg', value: '€1.85k' },
];

const housingStats = [
  { label: 'Viewings', value: '3' },
  { label: 'Applications', value: '2' },
  { label: 'Favorites', value: '5' },
  { label: 'Move-in', value: 'Sep 1' },
];

const careerStats = [
  { label: 'Applied', value: '2' },
  { label: 'Interviews', value: '1' },
  { label: 'Offers', value: '0' },
  { label: 'Networking', value: '5' },
];

const academicStats = [
  { label: 'Semester', value: '2' },
  { label: 'GPA', value: '1.8' },
  { label: 'Credits', value: '24/30' },
  { label: 'Exams', value: '3 left' },
];

const aiInsights = [
  {
    id: '1',
    type: 'action' as const,
    title: 'Cost Optimization',
    description: 'Switching to Wise for forex could save €200 on your blocked account transfer.',
    icon: Wallet,
    action: { label: 'Switch Now', href: '/finance/forex' },
  },
  {
    id: '2',
    type: 'warning' as const,
    title: 'Deadline Alert',
    description: 'Visa appointment in 3 days - book now to secure your preferred slot.',
    icon: AlertTriangle,
    action: { label: 'Book Appointment', href: '/visa/appointment' },
  },
  {
    id: '3',
    type: 'success' as const,
    title: 'Progress Update',
    description: 'Stage 3: 67% complete! Only 2 documents left for TUM application.',
    icon: Check,
    action: { label: 'Continue', href: '/applications' },
  },
];

const stageProgress = {
  dream: { progress: 100, nextMilestone: 'Country selected: Germany' },
  select: { progress: 100, nextMilestone: 'Programs shortlisted: TUM, RWTH, KIT' },
  apply: { progress: 67, nextMilestone: 'Submit TUM application' },
  visa: { progress: 40, nextMilestone: 'Book appointment' },
  finance: { progress: 25, nextMilestone: 'Open blocked account' },
  housing: { progress: 10, nextMilestone: 'Start search' },
  travel: { progress: 0, nextMilestone: 'Book flights' },
  arrival: { progress: 0, nextMilestone: 'Anmeldung appointment' },
  academic: { progress: 0, nextMilestone: 'Semester starts Oct' },
  career: { progress: 5, nextMilestone: 'Build profile' },
  graduation: { progress: 0, nextMilestone: 'Graduation 2027' },
};

const stages = [
  { id: 'dream', name: 'Dream', shortName: 'Dream' },
  { id: 'select', name: 'Select', shortName: 'Select' },
  { id: 'apply', name: 'Apply', shortName: 'Apply' },
  { id: 'visa', name: 'Visa', shortName: 'Visa' },
  { id: 'finance', name: 'Finance', shortName: 'Finance' },
  { id: 'housing', name: 'Housing', shortName: 'Housing' },
  { id: 'travel', name: 'Travel', shortName: 'Travel' },
  { id: 'arrival', name: 'Arrival', shortName: 'Arrival' },
  { id: 'academic', name: 'Academic', shortName: 'Academic' },
  { id: 'career', name: 'Career', shortName: 'Career' },
  { id: 'graduation', name: 'Graduation', shortName: 'Graduation' },
];

const currentStage = 'apply';
const overallProgress = 67;
const healthScore = 78;
const healthFactors = [
  { label: 'Visa appointment in 3 days', status: 'warning' },
  { label: 'IELTS expires in 45 days', status: 'warning' },
  { label: 'All applications on track', status: 'success' },
  { label: 'Finance plan 25% complete', status: 'info' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Section 1: Hero Progress */}
      <section className="mb-8" aria-labelledby="hero-progress-heading">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Overall Progress */}
          <div className="lg:col-span-2">
            <ProgressCard
              title="Overall Journey Progress"
              subtitle="From dream to graduation"
              progress={overallProgress}
              stages={stages.map(s => ({ ...s, progress: stageProgress[s.id as keyof typeof stageProgress]?.progress || 0 }))}
              currentStage={stages.findIndex(s => s.id === currentStage) + 1}
            />
          </div>

          {/* Current Stage + Health Score */}
          <div className="space-y-4">
            <StageCard
              stage={stages.find(s => s.id === currentStage)!}
              progress={stageProgress[currentStage as keyof typeof stageProgress]?.progress || 0}
              nextMilestone={stageProgress[currentStage as keyof typeof stageProgress]?.nextMilestone}
            />

            <HealthScoreCard score={healthScore} factors={healthFactors} />
          </div>
        </div>
      </section>

      {/* Section 2: Timeline & Tasks */}
      <section className="mb-8" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className="sr-only">Timeline & Tasks</h2>

        <div className="grid lg:grid-cols-2 gap-6">
          <TodayTasksCard tasks={todayTasks} />
          <UpcomingDeadlinesCard deadlines={upcomingDeadlines} />
        </div>

        <CriticalPathCard criticalPath={criticalPath} />
      </section>

      {/* Section 3: Status Panels */}
      <section className="mb-8" aria-labelledby="status-panels-heading">
        <h2 id="status-panels-heading" className="sr-only">Status Panels</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatusPanel
            title="Applications"
            icon={FileText}
            color="primary"
            stats={applicationStats}
            primaryAction={{ label: 'Manage Applications', href: '/applications' }}
            secondaryAction={{ label: 'Start New', href: '/applications/new' }}
          />

          <StatusPanel
            title="Visa"
            icon={ShieldCheck}
            color="secondary"
            stats={visaStats}
            progress={40}
            primaryAction={{ label: 'Visa Checklist', href: '/visa' }}
          />

          <StatusPanel
            title="Finance"
            icon={Wallet}
            color="accent"
            stats={financeStats}
            progress={25}
            primaryAction={{ label: 'Budget Planner', href: '/finance/budget' }}
          />

          <StatusPanel
            title="Housing"
            icon={Home}
            color="success"
            stats={housingStats}
            primaryAction={{ label: 'Search Housing', href: '/housing' }}
          />

          <StatusPanel
            title="Career"
            icon={Briefcase}
            color="warning"
            stats={careerStats}
            primaryAction={{ label: 'Job Portal', href: '/career/jobs' }}
          />

          <StatusPanel
            title="Academic"
            icon={GraduationCap}
            color="info"
            stats={academicStats}
            progress={15}
            primaryAction={{ label: 'Semester Plan', href: '/academic/timetable' }}
          />
        </div>
      </section>

      {/* Section 4: AI Insights */}
      <section className="mb-8" aria-labelledby="ai-insights-heading">
        <header className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
            </div>
            <div>
              <h2 id="ai-insights-heading" className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50">AI Insights</h2>
              <p className="text-body-xs text-neutral-500 dark:text-neutral-400">Personalized recommendations based on your profile</p>
            </div>
          </div>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {aiInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>

        <div className="text-center mt-6">
          <Button asChild variant="ghost" size="sm">
            <a href="/chat?context=insights">View All Insights →</a>
          </Button>
        </div>
      </section>
    </div>
  );
}

// Component implementations
function ProgressCard({ title, subtitle, progress, stages, currentStage }: { title: string; subtitle: string; progress: number; stages: Array<{ id: string; name: string; shortName: string; progress: number }>; currentStage: number }) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 id="hero-progress-heading" className="font-display font-semibold text-heading-md text-neutral-900 dark:text-neutral-50">
            {title}
          </h2>
          <p className="text-body-sm text-neutral-600 dark:text-neutral-400 mt-1">{subtitle}</p>
        </div>
        <Badge variant="outline" size="sm">
          Stage {currentStage} of 11
        </Badge>
      </div>

      <div className="flex items-center justify-center gap-8 mb-8">
        <CircularProgress value={progress} size={120} strokeWidth={8} showValue>
          <div className="text-center">
            <p className="text-body-sm text-neutral-500 dark:text-neutral-400">Complete</p>
          </div>
        </CircularProgress>

        <div className="flex-1 space-y-3 max-w-xs">
          {stages.map((stage) => (
            <StageProgressBar key={stage.id} stage={stage} isCurrent={stage.id === stages[currentStage - 1]?.id} isComplete={stage.progress === 100} />
          ))}
        </div>
      </div>

      <StageTimeline stages={stages} currentStage={currentStage} />
    </Card>
  );
}

function StageProgressBar({ stage, isCurrent, isComplete }: { stage: { name: string; shortName: string; progress: number }; isCurrent: boolean; isComplete: boolean }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className={cn('text-body-xs font-medium', isCurrent && 'text-primary-600 dark:text-primary-400', isComplete && 'text-success-600 dark:text-success-400')}>
          {stage.name}
          {isCurrent && <span className="ml-1.5">•</span>}
        </span>
        <span className="text-body-xs text-neutral-500 dark:text-neutral-400 font-mono tabular-nums">{stage.progress}%</span>
      </div>
      <div className="h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all duration-500 ease-out', isComplete ? 'bg-success-500' : 'bg-primary-500')} style={{ width: `${stage.progress}%` }} role="progressbar" aria-valuenow={stage.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`${stage.name} progress`} />
      </div>
    </div>
  );
}

function StageTimeline({ stages, currentStage }: { stages: Array<{ id: string; name: string; shortName: string; progress: number }>; currentStage: number }) {
  return (
    <div className="relative pt-4" role="img" aria-label="Journey stages timeline">
      <div className="absolute left-0 right-0 top-4 h-0.5 bg-gradient-to-r from-neutral-200 via-primary-200 to-neutral-200 dark:from-neutral-700 dark:via-primary-800 dark:to-neutral-700" aria-hidden="true" />
      <div className="flex items-start justify-between">
        {stages.map((stage, index) => {
          const isComplete = stage.progress === 100;
          const isCurrent = index === currentStage - 1;
          return (
            <div key={stage.id} className="flex flex-col items-center flex-1 relative z-10">
              <div className={cn('w-8 h-8 rounded-full border-3 flex items-center justify-center transition-all duration-300', isComplete && 'bg-success-500 border-success-500', isCurrent && !isComplete && 'bg-primary-500 border-primary-500 ring-4 ring-primary-500/20 animate-pulse-ring', !isComplete && !isCurrent && 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-600')}>
                {isComplete ? <Check className="w-4 h-4 text-white" aria-hidden="true" /> : <span className="font-display font-bold text-body-xs text-neutral-500 dark:text-neutral-400">{index + 1}</span>}
              </div>
              <span className={cn('mt-2 text-overline text-center max-w-[80px] leading-tight', isCurrent ? 'text-primary-600 dark:text-primary-400 font-semibold' : 'text-neutral-500 dark:text-neutral-400')}>{stage.shortName}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StageCard({ stage, progress, nextMilestone }: { stage: { id: string; name: string; shortName: string }; progress: number; nextMilestone?: string }) {
  return (
    <Card className="p-4">
      <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mb-3">
        <span className="text-2xl" aria-hidden="true">📝</span>
      </div>
      <h3 className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50 mb-1">{stage.name}</h3>
      <Progress value={progress} size="sm" showLabel />
      {nextMilestone && <p className="text-body-xs text-primary-600 dark:text-primary-400 mt-2">Next: {nextMilestone}</p>}
      <Button asChild variant="outline" size="sm" className="w-full mt-3">
        <a href={`/journey/stage/${stage.id}`}>View {stage.name} →</a>
      </Button>
    </Card>
  );
}

function HealthScoreCard({ score, factors }: { score: number; factors: Array<{ label: string; status: 'success' | 'warning' | 'info' }> }) {
  const statusColors = { success: 'text-success-600 dark:text-success-400', warning: 'text-warning-600 dark:text-warning-400', info: 'text-primary-600 dark:text-primary-400' };
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-success-50 dark:bg-success-900/30 flex items-center justify-center">
            <span className="text-success-600 dark:text-success-400">🟢</span>
          </div>
          <div>
            <h3 className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50">Health Score</h3>
            <p className="text-body-xs text-neutral-500 dark:text-neutral-400">Good</p>
          </div>
        </div>
        <div className="text-right">
          <div className="font-display font-bold text-heading-lg text-success-600 dark:text-success-400">{score}</div>
          <div className="text-overline text-neutral-500 dark:text-neutral-400">/100</div>
        </div>
      </div>
      <ul className="space-y-2" role="list">
        {factors.map((factor) => (
          <li key={factor.label} className="flex items-center gap-2 text-body-xs">
            <span className={cn('w-1.5 h-1.5 rounded-full', factor.status === 'success' && 'bg-success-500', factor.status === 'warning' && 'bg-warning-500', factor.status === 'info' && 'bg-primary-500')} />
            <span className={cn('text-body-xs', statusColors[factor.status])}>{factor.label}</span>
          </li>
        ))}
      </ul>
      <Button asChild variant="ghost" size="sm" className="w-full mt-3">
        <a href="/dashboard/progress">View All Alerts →</a>
      </Button>
    </Card>
  );
}

function TodayTasksCard({ tasks }: { tasks: typeof todayTasks }) {
  return (
    <Card className="overflow-hidden">
      <header className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-50 dark:bg-accent-900/30 flex items-center justify-center">
            <Sun className="w-5 h-5 text-accent-600 dark:text-accent-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50">Today's Tasks</h3>
            <p className="text-body-xs text-neutral-500 dark:text-neutral-400">{tasks.filter(t => t.priority === 'CRITICAL').length} critical, {tasks.length} total</p>
          </div>
        </div>
        <Button asChild variant="ghost" size="sm"><a href="/tasks?view=today">View All</a></Button>
      </header>
      <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
        {tasks.map((task) => (
          <TaskRow key={task.id} task={task} />
        ))}
      </div>
    </Card>
  );
}

function TaskRow({ task }: { task: typeof todayTasks[0] }) {
  const priorityColors = { CRITICAL: 'border-error-500 text-error-600', HIGH: 'border-warning-500 text-warning-600', MEDIUM: 'border-primary-500 text-primary-600' };
  return (
    <div className="px-6 py-4 flex items-center gap-4">
      <input type="checkbox" className="w-5 h-5 rounded border-neutral-300 text-primary-500 focus:ring-primary-500" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h4 className="font-medium text-body-sm text-neutral-900 dark:text-neutral-50 truncate">{task.title}</h4>
          <Badge variant="outline" size="xs" className={priorityColors[task.priority]}>{task.priority}</Badge>
          <Badge variant="outline" size="xs" className="border-primary-200 text-primary-600 dark:border-primary-800 dark:text-primary-400">Stage {task.stage}</Badge>
        </div>
        <p className="text-body-xs text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-1">{task.description}</p>
      </div>
      <time className="text-body-xs font-mono tabular-nums text-error-600 dark:text-error-400">Due today</time>
    </div>
  );
}

function UpcomingDeadlinesCard({ deadlines }: { deadlines: typeof upcomingDeadlines }) {
  return (
    <Card className="overflow-hidden">
      <header className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-warning-50 dark:bg-warning-900/30 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-warning-600 dark:text-warning-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50">Upcoming Deadlines</h3>
            <p className="text-body-xs text-neutral-500 dark:text-neutral-400">Next 30 days</p>
          </div>
        </div>
        <Button asChild variant="ghost" size="sm"><a href="/tasks?view=deadlines">View All</a></Button>
      </header>
      <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
        {deadlines.map((deadline) => (
          <DeadlineRow key={deadline.id} deadline={deadline} />
        ))}
      </div>
    </Card>
  );
}

function DeadlineRow({ deadline }: { deadline: typeof upcomingDeadlines[0] }) {
  const daysLeft = Math.ceil((deadline.date.getTime() - Date.now()) / 86400000);
  const isUrgent = daysLeft <= 7;
  const isOverdue = daysLeft < 0;
  return (
    <a href={deadline.url} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h4 className="font-medium text-body-sm text-neutral-900 dark:text-neutral-50 truncate">{deadline.title}</h4>
          <Badge size="xs" variant={isOverdue ? 'error' : isUrgent ? 'warning' : 'outline'}>{deadline.type}</Badge>
        </div>
        <p className="text-body-xs text-neutral-500 dark:text-neutral-400 mt-1 truncate">{deadline.description}</p>
      </div>
      <div className="flex items-center gap-4 flex-shrink-0">
        <div className={cn('text-right', isOverdue && 'text-error-600 dark:text-error-400', isUrgent && !isOverdue && 'text-warning-600 dark:text-warning-400')}>
          <div className="font-display font-bold text-heading-sm tabular-nums">{isOverdue ? 'OVERDUE' : `${daysLeft}d`}</div>
          <div className="text-overline text-neutral-500 dark:text-neutral-400">{isOverdue ? 'days overdue' : 'days left'}</div>
        </div>
        <ChevronRight className="w-4 h-4 text-neutral-400" aria-hidden="true" />
      </div>
    </a>
  );
}

function CriticalPathCard({ criticalPath }: { criticalPath: typeof criticalPath }) {
  return (
    <Card className="p-6">
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-error-50 dark:bg-error-900/30 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-error-600 dark:text-error-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50">Critical Path</h3>
            <p className="text-body-xs text-neutral-500 dark:text-neutral-400">Tasks blocking your progress</p>
          </div>
        </div>
        <Button asChild variant="ghost" size="sm"><a href="/tasks?view=critical">View All</a></Button>
      </header>
      <div className="space-y-3">
        {criticalPath.slice(0, 3).map((task, index) => (
          <div key={task.id} className="flex items-center gap-4 p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
            <div className="w-8 h-8 rounded-full bg-error-100 dark:bg-error-900/30 flex items-center justify-center text-error-600 dark:text-error-400 font-bold text-sm">{index + 1}</div>
            <div className="flex-1">
              <p className="font-medium text-body-sm text-neutral-900 dark:text-neutral-50">{task.title}</p>
              <p className="text-body-xs text-neutral-500 dark:text-neutral-400">{task.type} • {task.daysLeft === 0 ? 'Due today' : `${task.daysLeft}d left`}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-neutral-400" />
          </div>
        ))}
      </div>
    </Card>
  );
}

function StatusPanel({ title, icon: Icon, color, stats, progress, primaryAction, secondaryAction }: { title: string; icon: React.ComponentType<{ className?: string }>; color: string; stats: Array<{ label: string; value: string }>; progress?: number; primaryAction: { label: string; href: string }; secondaryAction?: { label: string; href: string } }) {
  return (
    <Card className="p-6">
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', `bg-${color}-50 dark:bg-${color}-900/30`)}>
            <Icon className={cn('w-5 h-5', `text-${color}-600 dark:text-${color}-400`)} aria-hidden="true" />
          </div>
          <h3 className="font-semibold text-body-md text-neutral-900 dark:text-neutral-50">{title}</h3>
        </div>
        {secondaryAction && <a href={secondaryAction.href} className="text-body-xs text-primary-600 dark:text-primary-400 hover:underline">{secondaryAction.label}</a>}
      </header>
      <dl className="grid grid-cols-2 gap-4 mb-6" role="list">
        {stats.map((stat) => (
          <div key={stat.label} className="space-y-1">
            <dt className="font-display font-bold text-heading-lg text-neutral-900 dark:text-neutral-50 tabular-nums">{stat.value}</dt>
            <dd className="text-body-xs text-neutral-500 dark:text-neutral-400">{stat.label}</dd>
          </div>
        ))}
      </dl>
      {progress && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-body-xs text-neutral-500 dark:text-neutral-400">Completion</span>
            <span className="text-body-xs font-mono tabular-nums text-primary-600 dark:text-primary-400">{progress}%</span>
          </div>
          <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} />
          </div>
        </div>
      )}
      <Button asChild variant="outline" size="sm" className="w-full"><a href={primaryAction.href}>{primaryAction.label}</a></Button>
    </Card>
  );
}

function InsightCard({ insight }: { insight: typeof aiInsights[0] }) {
  const variants = {
    info: { bg: 'primary-50', border: 'primary-200', iconBg: 'primary-100', iconColor: 'primary-600', dark: { bg: 'primary-900/30', border: 'primary-800', iconBg: 'primary-900/50', iconColor: 'primary-400' } },
    warning: { bg: 'warning-50', border: 'warning-200', iconBg: 'warning-100', iconColor: 'warning-600', dark: { bg: 'warning-900/30', border: 'warning-800', iconBg: 'warning-900/50', iconColor: 'warning-400' } },
    success: { bg: 'success-50', border: 'success-200', iconBg: 'success-100', iconColor: 'success-600', dark: { bg: 'success-900/30', border: 'success-800', iconBg: 'success-900/50', iconColor: 'success-400' } },
    action: { bg: 'accent-50', border: 'accent-200', iconBg: 'accent-100', iconColor: 'accent-600', dark: { bg: 'accent-900/30', border: 'accent-800', iconBg: 'accent-900/50', iconColor: 'accent-400' } },
  };
  const v = variants[insight.type];
  const Icon = insight.icon;
  return (
    <div className={cn('relative p-4 rounded-xl border transition-colors', `bg-${v.bg} dark:bg-${v.dark.bg} border-${v.border} dark:border-${v.dark.border}`)}>
      <div className="flex items-start gap-3">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', `bg-${v.iconBg} dark:bg-${v.dark.iconBg}`)}>
          <Icon className={cn('w-5 h-5', `text-${v.iconColor} dark:text-${v.dark.iconColor}`)} aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50 mb-1">{insight.title}</h4>
          <p className="text-body-sm text-neutral-600 dark:text-neutral-400 mb-3">{insight.description}</p>
          {insight.action && <Button asChild size="sm" variant={insight.type === 'action' ? 'primary' : 'outline'}><a href={insight.action.href}>{insight.action.label}</a></Button>}
        </div>
      </div>
    </div>
  );
}