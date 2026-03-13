import clsx from 'clsx';
import { useId } from 'react';

import styles from './Textarea.module.css';
import type { TextareaProps } from './Textarea.types.ts';

export const Textarea = ({
  size = 'md',
  error,
  label,
  helperText,
  fullWidth = false,
  className,
  id,
  rows = 4,
  ...props
}: TextareaProps) => {
  const baseId = useId();
  const componentId = id ?? `ds-textarea-${baseId}`;
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={clsx(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {label && (
        <label htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={componentId}
        rows={rows}
        className={clsx(styles.textareaRoot, styles[size], error && styles.error)}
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
