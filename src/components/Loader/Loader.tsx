import clsx from 'clsx';

import styles from './Loader.module.css';
import type { LoaderProps } from './Loader.types';

export const Loader = ({
  size = 'md',
  intent = 'neutral',
  className,
}: LoaderProps) => {
  return (
    <div
      className={clsx(styles.loader, styles[size], styles[intent], className)}
      role="status"
      aria-label="Loading"
    />
  );
};
