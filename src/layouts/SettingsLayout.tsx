import type { ReactNode } from 'react';

import styles from './SettingsLayout.module.css';
import { Header } from '../components/Header/Header';

export interface SettingsLayoutProps {
  headerLogo?: ReactNode;
  headerTitle?: string;
  breadcrumbs?: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
  user?: { name: string };
  onLogin?: () => void;
  onLogout?: () => void;
  onCreateAccount?: () => void;
}

export const SettingsLayout = ({
  headerLogo,
  headerTitle = 'Design System',
  breadcrumbs,
  sidebar,
  children,
  user,
  onLogin,
  onLogout,
  onCreateAccount,
}: SettingsLayoutProps) => {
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
          {breadcrumbs && <div className={styles.breadcrumbs}>{breadcrumbs}</div>}
          <div className={styles.layoutBody}>
            {sidebar && <aside className={styles.sidebar}>{sidebar}</aside>}
            <section className={styles.content}>{children}</section>
          </div>
        </div>
      </main>
    </div>
  );
};
