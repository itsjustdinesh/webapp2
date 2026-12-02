'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'error' | 'outline';
  size?: 'xs' | 'sm' | 'md';
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'outline', size = 'sm', children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-overline font-semibold',
          {
            'bg-success-50 text-success-700 dark:bg-success-900/30 dark:text-success-400': variant === 'success',
            'bg-warning-50 text-warning-700 dark:bg-warning-900/30 dark:text-warning-400': variant === 'warning',
            'bg-error-50 text-error-700 dark:bg-error-900/30 dark:text-error-400': variant === 'error',
            'border border-neutral-300 text-neutral-600 dark:border-neutral-600 dark:text-neutral-400': variant === 'outline',
            'px-2 py-0.5 text-[0.625rem]': size === 'xs',
            'px-2.5 py-0.5 text-overline': size === 'sm',
            'px-3 py-1 text-body-xs': size === 'md',
          },
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);
Badge.displayName = 'Badge';

export { Badge };