import clsx from 'clsx';
import { useId } from 'react';

import styles from './RadioButton.module.css';
import type { RadioButtonProps } from './RadioButton.types.ts';

export const RadioButton = ({
  size = 'md',
  label,
  helperText,
  error,
  className,
  id,
  ...props
}: RadioButtonProps) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helperId = helperText ? `${inputId}-help` : undefined;

  return (
    <div className={clsx(styles.wrapper, className)}>
      <label htmlFor={inputId} className={clsx(styles.label, styles[size])}>
        <div className={styles.inputWrapper}>
          <input
            type="radio"
            id={inputId}
            className={clsx(styles.radioRoot, styles[size], error && styles.error)}
            aria-describedby={helperId}
            aria-invalid={error || undefined}
            {...props}
          />
          <span className={styles.checkmark} />
        </div>
        {label && <span className={styles.labelText}>{label}</span>}
      </label>
      {helperText && (
        <span id={helperId} className={clsx(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
