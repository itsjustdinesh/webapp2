'use client';

import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface AccordionProps {
  items: AccordionItem[];
  className?: string;
  type?: 'single' | 'multiple';
  defaultValue?: string | string[];
}

export interface AccordionItem {
  id: string;
  question: string;
  answer: React.ReactNode;
  disabled?: boolean;
}

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ items, className, type = 'single', defaultValue = [], ...props }, ref) => {
    const [openItems, setOpenItems] = React.useState<string[]>(
      Array.isArray(defaultValue) ? defaultValue : [defaultValue]
    );

    const toggleItem = (id: string) => {
      setOpenItems(prev => {
        if (type === 'single') {
          return prev.includes(id) ? [] : [id];
        }
        return prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id];
      });
    };

    return (
      <div ref={ref} className={cn('space-y-4', className)} role="list" {...props}>
        {items.map((item) => (
          <AccordionItemComponent
            key={item.id}
            item={item}
            isOpen={openItems.includes(item.id)}
            onToggle={() => toggleItem(item.id)}
            disabled={item.disabled}
          />
        ))}
      </div>
    );
  }
);
Accordion.displayName = 'Accordion';

const AccordionItemComponent = ({
  item,
  isOpen,
  onToggle,
  disabled,
}: {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
  disabled?: boolean;
}) => (
  <details
    className={cn(
      'group bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden',
      disabled && 'opacity-50 pointer-events-none'
    )}
    open={isOpen}
    onToggle={onToggle}
    role="listitem"
  >
    <summary className={cn(
      'flex items-center justify-between p-6 cursor-pointer list-none',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900',
      disabled && 'cursor-not-allowed'
    )}>
      <h3 className="font-display font-medium text-heading-sm text-neutral-900 dark:text-neutral-50 pr-8">
        {item.question}
      </h3>
      <ChevronDown className="w-5 h-5 text-neutral-400 transition-transform duration-200 group-open:rotate-180 flex-shrink-0" aria-hidden="true" />
    </summary>
    <div className="px-6 pb-6 text-body-md text-neutral-600 dark:text-neutral-400 leading-relaxed animate-in">
      {item.answer}
    </div>
  </details>
);