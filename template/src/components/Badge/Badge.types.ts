import type { HTMLAttributes } from 'react';

export type BadgeVariant = 'solid' | 'subtle' | 'outline';
export type BadgeSize = 'sm' | 'md' | 'lg';
export type BadgeIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  className?: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  intent?: BadgeIntent;
}
