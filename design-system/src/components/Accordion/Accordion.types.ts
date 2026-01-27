import type { ReactNode } from 'react';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  isDisabled?: boolean;
}

export type AccordionVariant = 'default' | 'ghost' | 'separated' | 'bordered';
export type AccordionSize = 'sm' | 'md' | 'lg';

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpanded?: string[];
  variant?: AccordionVariant;
  size?: AccordionSize;
  showPeek?: boolean;
  peekHeight?: string | number;
  className?: string;
}
