import styles from './AuthLayout.module.css';
import type { AuthLayoutProps } from './AuthLayout.types.tsx';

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
