import clsx from 'clsx';

import styles from './Button.module.css';
import type { ButtonProps } from './Button.types.ts';

export const Button = ({
  size = 'md',
  variant = 'outline',
  intent = 'neutral',
  fullWidth = false,
  isLoading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) => {
  return (
    <button
      type="button"
      className={clsx(
        styles.root,
        styles[size],
        styles[variant],
        styles[intent],
        fullWidth && styles.fullWidth,
        isLoading && styles.loading,
        className
      )}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading && (
        <svg className={styles.spinner} viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle
            cx="8"
            cy="8"
            r="6"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="28"
            strokeDashoffset="10"
          />
        </svg>
      )}
      {children}
    </button>
  );
};
