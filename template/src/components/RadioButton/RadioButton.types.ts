import type { InputHTMLAttributes } from 'react';

export type RadioButtonSize = 'sm' | 'md' | 'lg';

export interface RadioButtonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: RadioButtonSize;
  label?: string;
  helperText?: string;
  error?: boolean;
}
