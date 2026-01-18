import clsx from 'clsx';

import styles from './Skeleton.module.css';
import type { SkeletonProps } from './Skeleton.types.ts';

export const Skeleton = ({
  variant = 'rectangular',
  width,
  height,
  animation = 'pulse',
  className,
  style,
  ...props
}: SkeletonProps) => {
  return (
    <div
      className={clsx(
        styles.root,
        styles[variant],
        animation !== 'none' && styles[animation],
        className
      )}
      style={{
        width,
        height,
        ...style,
      }}
      {...props}
    />
  );
};
