import clsx from 'clsx';
import { useId } from 'react';

import styles from './Select.module.css';
import type { SelectProps } from './Select.types.ts';

export const Select = ({
  size = 'md',
  error,
  label,
  helperText,
  className,
  id,
  options,
  children,
  ...props
}: SelectProps) => {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div className={clsx(styles.wrapper, className)}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={clsx(
          styles.selectRoot,
          styles[size],
          error && styles.error
        )}
        {...props}
      >
        {options
          ? options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
            ))
          : children}
      </select>
      {helperText && (
        <span className={clsx(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
