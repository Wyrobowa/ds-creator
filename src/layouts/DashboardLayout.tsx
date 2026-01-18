import type { ReactNode } from 'react';

import styles from './DashboardLayout.module.css';
import { Header } from '../components/Header/Header';

export interface DashboardLayoutProps {
  headerLogo?: ReactNode;
  headerTitle?: string;
  breadcrumbs?: ReactNode;
  actions?: ReactNode;
  stats?: ReactNode;
  children: ReactNode;
  user?: { name: string };
  onLogin?: () => void;
  onLogout?: () => void;
  onCreateAccount?: () => void;
}

export const DashboardLayout = ({
  headerLogo,
  headerTitle = 'Design System',
  breadcrumbs,
  actions,
  stats,
  children,
  user,
  onLogin,
  onLogout,
  onCreateAccount,
}: DashboardLayoutProps) => {
  return (
    <div className={styles.root}>
      <Header
        logo={headerLogo}
        title={headerTitle}
        user={user}
        onLogin={onLogin}
        onLogout={onLogout}
        onCreateAccount={onCreateAccount}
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
