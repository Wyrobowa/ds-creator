import type { InputHTMLAttributes } from 'react';

export type SliderSize = 'sm' | 'md' | 'lg';
export type SliderValue = number | [number, number];

export interface SliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'value' | 'defaultValue' | 'onChange'
> {
  className?: string;
  size?: SliderSize;
  label?: string;
  helperText?: string;
  fullWidth?: boolean;
  showValue?: boolean;
  showInputs?: boolean;
  value?: SliderValue;
  defaultValue?: SliderValue;
  onValueChange?: (value: SliderValue) => void;
}
