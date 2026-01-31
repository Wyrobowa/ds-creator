import type { StepperStatus, StepOptions } from './Step.types.ts';

const clampIndex = (index: number, length: number) => {
  if (Number.isNaN(index) || length <= 0) {
    return -1;
  }
  return Math.min(Math.max(index, 0), length - 1);
};

export const resolveCurrentIndex = (
  currentStep: number | string | undefined,
  steps: StepOptions[]
) => {
  if (typeof currentStep === 'number') {
    return clampIndex(currentStep, steps.length);
  }
  if (typeof currentStep === 'string') {
    return steps.findIndex((step) => step.id === currentStep);
  }
  return steps.findIndex((step) => step.status === 'current');
};

export const getStepStatus = (
  index: number,
  currentIndex: number,
  stepStatus?: StepperStatus
): StepperStatus => {
  if (stepStatus) {
    return stepStatus;
  }
  if (currentIndex === -1) {
    return 'upcoming';
  }
  if (index < currentIndex) {
    return 'completed';
  }
  if (index === currentIndex) {
    return 'current';
  }
  return 'upcoming';
};
