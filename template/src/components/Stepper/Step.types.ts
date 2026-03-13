export type StepperStatus = 'completed' | 'current' | 'upcoming' | 'error';

export interface StepOptions {
  id: string;
  label: string;
  description?: string;
  status?: StepperStatus;
  disabled?: boolean;
}

export interface StepProps {
  className?: string;
  step: StepOptions;
  index: number;
  status: StepperStatus;
  isInteractive: boolean;
  onStepClick?: (step: StepOptions, index: number) => void;
  isLast: boolean;
  id?: string;
}
