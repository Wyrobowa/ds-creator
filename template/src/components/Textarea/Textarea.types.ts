import type { TextareaHTMLAttributes } from 'react';

export type TextareaSize = 'sm' | 'md' | 'lg';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  size?: TextareaSize;
  error?: boolean;
  label?: string;
  helperText?: string;
  rows?: number;
  fullWidth?: boolean;
}
