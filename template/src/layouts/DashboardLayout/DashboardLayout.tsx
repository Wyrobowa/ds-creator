import clsx from 'clsx';

import styles from './DashboardLayout.module.css';
import type { DashboardLayoutProps } from './DashboardLayout.types.tsx';
import { Header } from '../../components/Header/Header.tsx';

export const DashboardLayout = ({
  headerLogo,
  headerTitle,
  breadcrumbs,
  actions,
  stats,
  children,
  user,
  onLogin,
  onLogout,
  onCreateAccount,
  className,
  maxWidth,
}: DashboardLayoutProps) => {
  return (
    <div className={clsx(styles.root, className)}>
      <Header
        logo={headerLogo}
        title={headerTitle}
        user={user}
        onLogin={onLogin}
        onLogout={onLogout}
        onCreateAccount={onCreateAccount}
        maxWidth={maxWidth}
      />
      <main className={styles.main}>
        <div className={styles.container}>
          {(breadcrumbs || actions) && (
            <div className={styles.topBar}>
              <div className={styles.breadcrumbs}>{breadcrumbs}</div>
              <div className={styles.actions}>{actions}</div>
            </div>
          )}
          {stats && <div className={styles.stats}>{stats}</div>}
          <div className={styles.content}>{children}</div>
        </div>
      </main>
    </div>
  );
};
