import clsx from 'clsx';
import type { ElementType, KeyboardEvent } from 'react';

import styles from './Step.module.css';
import type { StepProps } from './Step.types.ts';

export const Step = ({
  step,
  index,
  status,
  isInteractive,
  onStepClick,
  isLast,
  id,
  className,
}: StepProps) => {
  const isDisabled = Boolean(step.disabled);
  const StepContent: ElementType = isInteractive ? 'button' : 'div';
  const markerContent = status === 'error' ? '!' : String(index + 1);

  const handleClick = () => {
    if (isInteractive && !isDisabled) {
      onStepClick?.(step, index);
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (isInteractive && !isDisabled && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onStepClick?.(step, index);
    }
  };

  return (
    <li className={clsx(styles.step, styles[status], isDisabled && styles.disabled, className)}>
      <StepContent
        id={id}
        type={isInteractive ? 'button' : undefined}
        className={clsx(styles.stepRow, isInteractive && styles.interactive)}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-current={status === 'current' ? 'step' : undefined}
        aria-disabled={isDisabled ? true : undefined}
        disabled={isInteractive && isDisabled ? true : undefined}
        tabIndex={isInteractive && !isDisabled ? 0 : undefined}
      >
        <span className={styles.marker} aria-hidden="true">
          {markerContent}
        </span>
        <span className={styles.text}>
          <span className={styles.label}>{step.label}</span>
          {step.description && <span className={styles.description}>{step.description}</span>}
        </span>
      </StepContent>
      {!isLast && (
        <span
          className={clsx(styles.connector, styles[`connector-${status}`])}
          aria-hidden="true"
        />
      )}
    </li>
  );
};
