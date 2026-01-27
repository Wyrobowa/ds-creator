import clsx from 'clsx';
import { useId } from 'react';

import styles from './Textarea.module.css';
import type { TextareaProps } from './Textarea.types.ts';

export const Textarea = ({
  size = 'md',
  error,
  label,
  helperText,
  className,
  id,
  rows = 4,
  ...props
}: TextareaProps) => {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const helperId = helperText ? `${textareaId}-help` : undefined;

  return (
    <div className={clsx(styles.wrapper, className)}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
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
