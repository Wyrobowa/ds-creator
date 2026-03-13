import clsx from 'clsx';
import { useId } from 'react';

import styles from './Select.module.css';
import type { SelectProps } from './Select.types.ts';

export const Select = ({
  size = 'md',
  error,
  label,
  helperText,
  fullWidth = false,
  className,
  id,
  options,
  children,
  ...props
}: SelectProps) => {
  const baseId = useId();
  const componentId = id ?? `ds-select-${baseId}`;
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={clsx(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {label && (
        <label htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <select
        id={componentId}
        className={clsx(styles.selectRoot, styles[size], error && styles.error)}
        aria-describedby={helperId}
        aria-invalid={error || undefined}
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
        <span id={helperId} className={clsx(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
