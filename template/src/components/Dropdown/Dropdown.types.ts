import type { ReactNode } from 'react';

export type DropdownSize = 'sm' | 'md' | 'lg';

export interface DropdownOption {
  value: string | number;
  label: string;
  disabled?: boolean;
  icon?: ReactNode;
  description?: string;
}

export interface DropdownProps {
  options: DropdownOption[];
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (value: string | number) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  error?: boolean;
  disabled?: boolean;
  size?: DropdownSize;
  className?: string;
  id?: string;
  fullWidth?: boolean;
}
