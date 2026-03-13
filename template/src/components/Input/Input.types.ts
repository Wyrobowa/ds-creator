import type { InputHTMLAttributes } from 'react';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  className?: string;
  size?: InputSize;
  error?: boolean;
  label?: string;
  helperText?: string;
  fullWidth?: boolean;
}
