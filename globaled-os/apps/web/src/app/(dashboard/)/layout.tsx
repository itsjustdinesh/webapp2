'use client';

import { useState } from 'react';
import { Link, usePathname } from 'next/navigation';
import { Menu, X, ChevronLeft, ChevronRight, Sun, Moon, Globe, Bell, MessageSquare, User, Settings, HelpCircle, LogOut, LayoutDashboard, MapPin, GraduationCap, FileText, ShieldCheck, Wallet, Home, Plane, Briefcase, Award, Users, BookOpen, Calculator, Search, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

const navSections = [
  {
    id: 'journey',
    title: 'Journey Stages',
    items: [
      { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { id: 'dream', label: '1. Dream', href: '/journey/stage/dream', icon: MapPin },
      { id: 'select', label: '2. Universities', href: '/journey/stage/select', icon: GraduationCap },
      { id: 'apply', label: '3. Applications', href: '/journey/stage/apply', icon: FileText },
      { id: 'visa', label: '4. Visa', href: '/journey/stage/visa', icon: ShieldCheck },
      { id: 'finance', label: '5. Finance', href: '/journey/stage/finance', icon: Wallet },
      { id: 'housing', label: '6. Housing', href: '/journey/stage/housing', icon: Home },
      { id: 'travel', label: '7. Travel', href: '/journey/stage/travel', icon: Plane },
      { id: 'arrival', label: '8. Arrival', href: '/journey/stage/arrival', icon: MapPin },
      { id: 'academic', label: '9. Academic', href: '/journey/stage/academic', icon: BookOpen },
      { id: 'career', label: '10. Career', href: '/journey/stage/career', icon: Briefcase },
      { id: 'graduation', label: '11. Graduation', href: '/journey/stage/graduation', icon: Award },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { id: 'documents', label: 'Documents', href: '/documents', icon: FileText },
      { id: 'chat', label: 'AI Chat', href: '/chat', icon: MessageSquare, badge: 'New' },
      { id: 'community', label: 'Community', href: '/community', icon: Users },
      { id: 'marketplace', label: 'Marketplace', href: '/marketplace', icon: Calculator },
    ],
  },
  {
    id: 'settings',
    title: '',
    items: [
      { id: 'settings', label: 'Settings', href: '/settings', icon: Settings },
      { id: 'help', label: 'Help', href: '/help', icon: HelpCircle },
    ],
  },
];

const mobileNavItems = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/journey', label: 'Journey', icon: MapPin },
  { href: '/chat', label: 'Chat', icon: MessageSquare },
  { href: '/tasks', label: 'Tasks', icon: FileText },
  { href: '/settings', label: 'Profile', icon: User },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={cn(
        'fixed left-0 top-16 bottom-0 z-30 bg-white dark:bg-neutral-950 border-r border-neutral-200 dark:border-neutral-800 transition-all duration-250',
        sidebarCollapsed ? 'w-18' : 'w-72',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        <nav className="h-full flex flex-col" aria-label="Main navigation">
          {/* Primary Navigation */}
          <div className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navSections.map((section) => (
              <NavSection key={section.id} section={section} isCollapsed={sidebarCollapsed} activePath={pathname} />
            ))}
          </div>

          {/* Bottom: User Progress */}
          <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
            <UserProgressSummary />
          </div>

          {/* Collapse Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute -right-3 top-1/2 -translate-y-1/2 lg:hidden"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </Button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        <DashboardTopBar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="container-2xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md border-t border-neutral-200 dark:border-neutral-800 z-30" aria-label="Bottom navigation">
        <div className="flex items-center justify-around h-full">
          {mobileNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-colors',
                pathname === item.href
                  ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30'
                  : 'text-neutral-500 dark:text-neutral-400 active:text-neutral-700 dark:active:text-neutral-300'
              )}
              aria-current={pathname === item.href ? 'page' : undefined}
            >
              <item.icon className="w-6 h-6" aria-hidden="true" />
              <span className="text-overline">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

function NavSection({ section, isCollapsed, activePath }: { section: typeof navSections[0]; isCollapsed: boolean; activePath: string }) {
  return (
    <div className="space-y-1">
      {section.title && !isCollapsed && (
        <h3 className="px-3 py-1 text-overline text-neutral-500 dark:text-neutral-400">
          {section.title}
        </h3>
      )}
      <ul className="space-y-0.5" role="list">
        {section.items.map((item) => (
          <li key={item.id}>
            <NavItem item={item} isCollapsed={isCollapsed} isActive={activePath === item.href || (item.href !== '/dashboard' && activePath.startsWith(item.href))} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function NavItem({ item, isCollapsed, isActive }: { item: typeof navSections[0].items[0]; isCollapsed: boolean; isActive: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-xl text-body-sm font-medium transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900',
        isActive
          ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
          : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-50',
        isCollapsed && 'justify-center px-2'
      )}
      aria-current={isActive ? 'page' : undefined}
      title={isCollapsed ? item.label : undefined}
    >
      <Icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
      {!isCollapsed && <span>{item.label}</span>}
      {item.badge && !isCollapsed && (
        <span className="ml-auto px-2 py-0.5 text-[0.625rem] font-semibold bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">
          {item.badge}
        </span>
      )}
      {item.badge && isCollapsed && (
        <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-[0.625rem] font-semibold bg-primary-500 text-white rounded-full">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

function UserProgressSummary() {
  return (
    <div className="p-3 bg-primary-50 dark:bg-primary-900/30 rounded-xl border border-primary-200 dark:border-primary-800">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50">Overall Progress</span>
        <span className="font-display font-bold text-heading-sm text-primary-600 dark:text-primary-400">67%</span>
      </div>
      <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-500" style={{ width: '67%' }} />
      </div>
      <div className="flex items-center justify-between mt-2 text-overline text-neutral-500 dark:text-neutral-400">
        <span>Stage 3/11</span>
        <span className="text-success-600 dark:text-success-400">🟢 Good</span>
      </div>
    </div>
  );
}

function DashboardTopBar({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 z-20 lg:z-10">
      <div className="container-xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Left: Brand + Search */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick} aria-label="Open menu">
            <Menu className="w-6 h-6" />
          </Button>

          <Link href="/dashboard" className="flex items-center gap-2" aria-label="GlobalEd OS Home">
            <span className="w-7 h-7 rounded-xl bg-primary-500 flex items-center justify-center text-white font-bold">GE</span>
            <span className="font-display font-bold text-heading-sm text-neutral-900 dark:text-neutral-50 hidden sm:block">
              GlobalEd<span className="text-primary-500">OS</span>
            </span>
          </Link>

          {/* Global Search */}
          <div className="hidden lg:block w-80 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search universities, visas, scholarships..."
              className="w-full pl-10 pr-4 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 text-body-sm text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              onFocus={() => window.location.href = '/search'}
              readOnly
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* AI Chat Quick Access */}
          <Button variant="ghost" size="md" className="hidden sm:flex items-center gap-2 px-3" onClick={() => window.location.href = '/chat'}>
            <MessageSquare className="w-4 h-4" />
            <span className="text-body-sm font-medium">Ask AI</span>
            <span className="px-1.5 py-0.5 text-[0.625rem] font-semibold bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-400 rounded-full">New</span>
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-error-500 text-white text-[0.625rem] font-semibold rounded-full flex items-center justify-center">3</span>
          </Button>

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon">
            <Sun className="w-5 h-5" />
          </Button>

          {/* Language Selector */}
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex items-center gap-1.5 px-3">
            <Globe className="w-4 h-4" />
            <span className="text-body-sm font-medium">EN</span>
            <ChevronDown className="w-4 h-4" />
          </Button>

          {/* User Menu */}
          <div className="relative">
            <Button variant="ghost" size="icon" className="p-1">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-semibold text-sm">PS</div>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}