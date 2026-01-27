import styles from './AppLayout.module.css';
import type { AppLayoutProps } from './AppLayout.types.ts';
import { Header } from '../../components/Header/Header.tsx';
import { NavBar } from '../../components/NavBar/NavBar.tsx';

/**
 * AppLayout provides a standard layout structure that includes both
 * a Header (for branding and user state) and a NavBar (for navigation).
 *
 * This component demonstrates the distinct roles of Header and NavBar.
 */
export const AppLayout = ({
  headerLogo,
  headerTitle = 'Design System',
  user,
  navItems,
  activeNavId,
  navActions,
  children,
  onLogin,
  onLogout,
  onCreateAccount,
  onNavItemClick,
}: AppLayoutProps) => {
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
      <NavBar
        items={navItems}
        activeId={activeNavId}
        actions={navActions}
        onItemClick={onNavItemClick}
      />
      <main className={styles.main}>
        <div className={styles.container}>{children}</div>
      </main>
    </div>
  );
};
