import type { ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'solid' | 'subtle' | 'outline';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'brand';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  intent?: ButtonIntent;
  isLoading?: boolean;
  fullWidth?: boolean;
  className?: string;
}
