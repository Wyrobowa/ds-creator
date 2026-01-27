import clsx from 'clsx';
import { useState } from 'react';

import styles from './Avatar.module.css';
import type { AvatarProps } from './Avatar.types.ts';

export const Avatar = ({
  src,
  alt,
  name,
  size = 'md',
  fallback,
  className,
  ...props
}: AvatarProps) => {
  const [hasError, setHasError] = useState(false);
  const accessibleLabel = alt ?? name;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('');
  };

  const renderContent = () => {
    if (src && !hasError) {
      return (
        <img
          src={src}
          alt={accessibleLabel || ''}
          className={styles.image}
          onError={() => setHasError(true)}
        />
      );
    }

    if (fallback) {
      return <span className={styles.fallback}>{fallback}</span>;
    }
    if (name) {
      return <span className={styles.fallback}>{getInitials(name)}</span>;
    }

    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={clsx(styles.image, styles.defaultIcon)}
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    );
  };

  return (
    <div className={clsx(styles.root, styles[size], className)} {...props}>
      {renderContent()}
    </div>
  );
};
