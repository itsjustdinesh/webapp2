'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  variant?: 'default' | 'success' | 'warning' | 'error';
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, max = 100, size = 'md', showLabel = false, variant = 'default', ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        <div className={cn(
          'h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden',
          size === 'sm' && 'h-1',
          size === 'lg' && 'h-2.5'
        )} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label="Progress">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-500 ease-out',
              variant === 'default' && 'bg-gradient-to-r from-primary-500 to-secondary-500',
              variant === 'success' && 'bg-success-500',
              variant === 'warning' && 'bg-warning-500',
              variant === 'error' && 'bg-error-500',
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
        {showLabel && (
          <div className="flex items-center justify-between mt-1.5">
            <span className="text-body-xs text-neutral-500 dark:text-neutral-400">Progress</span>
            <span className="text-body-xs font-mono tabular-nums text-primary-600 dark:text-primary-400">
              {Math.round(percentage)}%
            </span>
          </div>
        )}
      </div>
    );
  }
);
Progress.displayName = 'Progress';

export interface CircularProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  showValue?: boolean;
  valueClassName?: string;
  trackColor?: string;
  progressColor?: string;
  children?: React.ReactNode;
}

export const CircularProgress = React.forwardRef<HTMLDivElement, CircularProgressProps>(
  ({ className, value, max = 100, size = 120, strokeWidth = 8, showValue = false, valueClassName, trackColor, progressColor, children, ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <div ref={ref} className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }} {...props}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle
            className="transition-all duration-500"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={trackColor || 'rgb(226 232 240)'}
            strokeWidth={strokeWidth}
          />
          <circle
            className="transition-all duration-500 transform -rotate-90"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={progressColor || 'url(#progress-gradient)'}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ filter: 'drop-shadow(0 2px 4px rgb(59 59 214 / 0.3))' }}
          />
          <defs>
            <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B3BD6" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
        </svg>
        {showValue && (
          <div className="absolute inset-0 flex items-center justify-center">
            {children || (
              <div className={cn('text-center', valueClassName)}>
                <span className="font-display font-bold text-display-sm text-neutral-900 dark:text-neutral-50">
                  {Math.round(percentage)}%
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);
CircularProgress.displayName = 'CircularProgress';