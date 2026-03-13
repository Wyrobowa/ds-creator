import clsx from 'clsx';
import { useId } from 'react';

import styles from './Input.module.css';
import type { InputProps } from './Input.types.ts';

export const Input = ({
  size = 'md',
  error,
  label,
  helperText,
  fullWidth = false,
  className,
  id,
  ...props
}: InputProps) => {
  const baseId = useId();
  const componentId = id ?? `ds-input-${baseId}`;
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={clsx(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {label && (
        <label htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={componentId}
        className={clsx(styles.inputRoot, styles[size], error && styles.error)}
        aria-describedby={helperId}
        aria-invalid={error || undefined}
        {...props}
      />
      {helperText && (
        <span id={helperId} className={clsx(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
