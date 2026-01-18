import type { ReactNode } from 'react';

import styles from './AuthLayout.module.css';

export interface AuthLayoutProps {
  logo?: ReactNode;
  title?: string;
  description?: string;
  children: ReactNode;
}

export const AuthLayout = ({
  logo,
  title,
  description,
  children,
}: AuthLayoutProps) => {
  return (
    <div className={styles.root}>
      <div className={styles.card}>
        <div className={styles.header}>
          {logo && <div className={styles.logo}>{logo}</div>}
          {title && <h1 className={styles.title}>{title}</h1>}
          {description && <p className={styles.description}>{description}</p>}
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
};
