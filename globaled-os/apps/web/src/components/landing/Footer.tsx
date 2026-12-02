'use client';

import { Link } from 'react';
import { Twitter, Linkedin, Github, Youtube, Mail } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const footerLinks = {
  product: [
    { label: 'University Search', href: '/universities' },
    { label: 'AI Match Tool', href: '/match' },
    { label: 'Application Builder', href: '/applications' },
    { label: 'Visa Assistant', href: '/visa' },
    { label: 'Finance Tools', href: '/finance' },
    { label: 'Housing', href: '/housing' },
    { label: 'Career Launchpad', href: '/career' },
    { label: 'Pricing', href: '/pricing' },
  ],
  resources: [
    { label: 'Blog & Guides', href: '/blog' },
    { label: 'Country Guides', href: '/guides/countries' },
    { label: 'University Guides', href: '/guides/universities' },
    { label: 'Visa Guides', href: '/guides/visa' },
    { label: 'Scholarship Database', href: '/scholarships' },
    { label: 'Student Stories', href: '/stories' },
    { label: 'Compare Tool', href: '/compare' },
    { label: 'Help Center', href: '/help' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Partnerships', href: '/partners' },
    { label: 'Consultants', href: '/consultants' },
    { label: 'Universities', href: '/for-universities' },
    { label: 'Employers', href: '/for-employers' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Data Processing Agreement', href: '/dpa' },
    { label: 'Security', href: '/security' },
    { label: 'GDPR Compliance', href: '/gdpr' },
    { label: 'DPDP Compliance', href: '/dpdp' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/globaledos', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com/company/globaledos', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/globaledos', label: 'GitHub' },
  { icon: Youtube, href: 'https://youtube.com/@globaledos', label: 'YouTube' },
  { icon: Mail, href: 'mailto:hello@globaled.os', label: 'Email' },
];

export function Footer() {
  return (
    <footer className="bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800" role="contentinfo">
      <div className="container-xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="GlobalEd OS Home">
              <span className="w-8 h-8 rounded-xl bg-primary-500 flex items-center justify-center text-white font-bold text-lg">GE</span>
              <span className="font-display font-bold text-heading-md text-neutral-900 dark:text-neutral-50">
                GlobalEd<span className="text-primary-500">OS</span>
              </span>
            </Link>
            <p className="text-body-sm text-neutral-600 dark:text-neutral-400 mb-6 max-w-xs">
              Your study abroad journey, intelligent. From dream to graduation and beyond.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-600 dark:text-neutral-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <nav aria-label="Product">
            <h4 className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50 mb-4">Product</h4>
            <ul className="space-y-3" role="list">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-body-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-label="Resources">
            <h4 className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50 mb-4">Resources</h4>
            <ul className="space-y-3" role="list">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-body-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h4 className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50 mb-4">Company</h4>
            <ul className="space-y-3" role="list">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-body-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal">
            <h4 className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50 mb-4">Legal</h4>
            <ul className="space-y-3" role="list">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-body-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Newsletter + Bottom */}
        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Newsletter */}
            <div className="lg:w-1/2">
              <h4 className="font-semibold text-body-sm text-neutral-900 dark:text-neutral-50 mb-3">Stay Updated</h4>
              <NewsletterForm />
            </div>

            {/* Copyright */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-body-xs text-neutral-500 dark:text-neutral-400">
              <p>&copy; {new Date().getFullYear()} GlobalEd OS. All rights reserved.</p>
              <div className="flex items-center gap-6">
                <Link href="/privacy" className="hover:text-primary-600 dark:hover:text-primary-400">Privacy</Link>
                <Link href="/terms" className="hover:text-primary-600 dark:hover:text-primary-400">Terms</Link>
                <Link href="/cookies" className="hover:text-primary-600 dark:hover:text-primary-400">Cookies</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function NewsletterForm() {
  return (
    <form className="flex gap-2 max-w-md" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        placeholder="Enter your email"
        className="flex-1 px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-body-sm text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
      />
      <Button type="submit" variant="primary" size="sm">
        Subscribe
      </Button>
    </form>
  );
}