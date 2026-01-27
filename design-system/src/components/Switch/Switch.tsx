import clsx from 'clsx';
import { useId } from 'react';

import styles from './Switch.module.css';
import type { SwitchProps } from './Switch.types.ts';

export const Switch = ({ label, helperText, className, disabled, id, ...props }: SwitchProps) => {
  const baseId = useId();
  const componentId = id ?? `ds-switch-${baseId}`;
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={clsx(styles.wrapper, className)}>
      <label htmlFor={componentId} className={clsx(styles.container, disabled && styles.disabled)}>
        <input
          type="checkbox"
          id={componentId}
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
