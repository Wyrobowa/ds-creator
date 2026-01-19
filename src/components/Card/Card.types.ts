import type { HTMLAttributes, ReactNode } from 'react';

import type { BoxBorderColor } from '../Box/Box.types.ts';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md';
  bordered?: boolean;
  borderColor?: BoxBorderColor;
}

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  subtitle?: ReactNode;
}

export type CardContentProps = HTMLAttributes<HTMLDivElement>

export type CardFooterProps = HTMLAttributes<HTMLDivElement>
