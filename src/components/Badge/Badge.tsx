import clsx from 'clsx';

import styles from './Badge.module.css';
import type { BadgeProps } from './Badge.types.ts';

export const Badge = ({
  variant = 'solid',
  size = 'md',
  intent = 'neutral',
  className,
  children,
  ...props
}: BadgeProps) => {
  return (
    <span
      className={clsx(
        styles.root,
        styles[variant],
        styles[size],
        styles[intent],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
