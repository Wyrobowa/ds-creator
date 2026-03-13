import type { HTMLAttributes } from 'react';

import type { StepOptions } from './Step.types.ts';

export type StepperOrientation = 'horizontal' | 'vertical';
export type StepperSize = 'sm' | 'md' | 'lg';

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  className?: string;
  steps: StepOptions[];
  currentStep?: number | string;
  orientation?: StepperOrientation;
  size?: StepperSize;
  onStepClick?: (step: StepOptions, index: number) => void;
  ariaLabel?: string;
  id?: string;
}
