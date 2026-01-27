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
  const baseId = useId();
  const componentId = id ?? `ds-radio-${baseId}`;
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={clsx(styles.wrapper, className)}>
      <label htmlFor={componentId} className={clsx(styles.label, styles[size])}>
        <div className={styles.inputWrapper}>
          <input
            type="radio"
            id={componentId}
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
