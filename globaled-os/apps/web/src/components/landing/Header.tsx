'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Globe, Sun, Moon, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'Journey', href: '#journey' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Guides', href: '/guides' },
  { label: 'Community', href: '/community' },
];

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800">
      <div className="container-xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" aria-label="GlobalEd OS Home">
            <span className="w-8 h-8 rounded-xl bg-primary-500 flex items-center justify-center text-white font-bold text-lg">GE</span>
            <span className="font-display font-bold text-heading-md text-neutral-900 dark:text-neutral-50">
              GlobalEd<span className="text-primary-500">OS</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-body-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex items-center gap-1.5 px-3"
                onClick={() => setLanguageOpen(!languageOpen)}
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span className="text-body-sm font-medium">EN</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
              {languageOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-elevated py-2 z-50 animate-in">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      className="w-full px-4 py-2 text-left text-body-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 flex items-center gap-2"
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            {/* Sign In */}
            <Link
              href="/sign-in"
              className="hidden sm:block text-body-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Sign In
            </Link>

            {/* Primary CTA */}
            <Button asChild size="md" variant="primary" className="hidden sm:inline-flex">
              <Link href="/sign-up">Get Started Free</Link>
            </Button>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-neutral-950 shadow-elevated animate-slide-right-enter p-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <span className="font-display font-bold text-heading-md text-neutral-900 dark:text-neutral-50">Menu</span>
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </Button>
            </div>
            <nav className="flex flex-col gap-4 flex-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-body-lg font-medium text-neutral-900 dark:text-neutral-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-neutral-200 dark:border-neutral-700 my-4 pt-4">
                <Button asChild variant="primary" className="w-full">
                  <Link href="/sign-up" onClick={() => setMobileMenuOpen(false)}>Get Started Free</Link>
                </Button>
                <Button asChild variant="outline" className="w-full mt-3">
                  <Link href="/sign-in" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
