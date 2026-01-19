import type { ReactNode, AnchorHTMLAttributes, HTMLAttributes } from 'react';

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  separator?: ReactNode;
  className?: string;
}

export interface BreadcrumbItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
  isCurrent?: boolean;
  children: ReactNode;
}
