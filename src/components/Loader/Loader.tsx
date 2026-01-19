import clsx from 'clsx';

import styles from './Loader.module.css';
import type { LoaderProps } from './Loader.types';

export const Loader = ({
  size = 'md',
  color,
  className,
}: LoaderProps) => {
  return (
    <div
      className={clsx(styles.loader, styles[size], className)}
      style={color ? { borderTopColor: color } : undefined}
      role="status"
      aria-label="Loading"
    />
  );
};
