import clsx from 'clsx';
import { useId } from 'react';

import styles from './Switch.module.css';
import type { SwitchProps } from './Switch.types.ts';

export const Switch = ({ label, helperText, className, disabled, id, ...props }: SwitchProps) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helperId = helperText ? `${inputId}-help` : undefined;

  return (
    <div className={clsx(styles.wrapper, className)}>
      <label htmlFor={inputId} className={clsx(styles.container, disabled && styles.disabled)}>
        <input
          type="checkbox"
          id={inputId}
          role="switch"
          disabled={disabled}
          className={styles.input}
          aria-describedby={helperId}
          {...props}
        />
        <span className={styles.track}>
          <span className={styles.thumb} />
        </span>
        {label && <span className={styles.label}>{label}</span>}
      </label>
      {helperText && (
        <span id={helperId} className={styles.helperText}>
          {helperText}
        </span>
      )}
    </div>
  );
};
