import type { ReactNode } from 'react';

import type { ButtonIntent, ButtonSize, ButtonVariant } from '../Button/Button.types.ts';

export interface PaginationLabels {
  first?: ReactNode;
  last?: ReactNode;
  next?: ReactNode;
  prev?: ReactNode;
}

export interface PaginationProps {
  id?: string;
  count: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  onFirstClick?: (page: number) => void;
  onLastClick?: (page: number) => void;
  onNextClick?: (page: number) => void;
  onPrevClick?: (page: number) => void;
  siblingCount?: number;
  boundaryCount?: number;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  showEllipsis?: boolean;
  disabled?: boolean;
  size?: ButtonSize;
  variant?: ButtonVariant;
  intent?: ButtonIntent;
  activeVariant?: ButtonVariant;
  activeIntent?: ButtonIntent;
  labels?: PaginationLabels;
  ariaLabel?: string;
  getPageLabel?: (page: number, isCurrent: boolean) => string;
  className?: string;
}
