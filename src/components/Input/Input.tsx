import clsx from 'clsx';
import { useId } from 'react';

import styles from './Input.module.css';
import type { InputProps } from './Input.types.ts';

export const Input = ({
  size = 'md',
  error,
  label,
  helperText,
  className,
  id,
  ...props
}: InputProps) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={clsx(styles.wrapper, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={clsx(
          styles.inputRoot,
          styles[size],
          error && styles.error
        )}
        {...props}
      />
      {helperText && (
        <span className={clsx(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
