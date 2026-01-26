import styles from './SettingsLayout.module.css';
import type { SettingsLayoutProps } from './SettingsLayout.types.tsx';
import { Header } from '../../components/Header/Header.tsx';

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
