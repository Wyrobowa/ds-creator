import type { SelectHTMLAttributes, ReactNode } from 'react';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  className?: string;
  size?: SelectSize;
  error?: boolean;
  label?: string;
  helperText?: string;
  options?: SelectOption[];
  children?: ReactNode;
  fullWidth?: boolean;
}
