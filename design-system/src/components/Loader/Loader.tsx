import clsx from 'clsx';

import styles from './Loader.module.css';
import type { LoaderProps } from './Loader.types.ts';

export const Loader = ({ id, size = 'md', intent = 'neutral', className }: LoaderProps) => {
  return (
    <div
      id={id}
      className={clsx(styles.loader, styles[size], styles[intent], className)}
      role="status"
      aria-label="Loading"
    />
  );
};
