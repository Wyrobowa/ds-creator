import clsx from 'clsx';

import styles from './AppLayout.module.css';
import type { AppLayoutProps } from './AppLayout.types.ts';
import { Box } from '../../components/Box/Box.tsx';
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
  headerTitle,
  user,
  navItems,
  activeNavId,
  navActions,
  children,
  onLogin,
  onLogout,
  onCreateAccount,
  onNavItemClick,
  className,
  maxWidth = '75rem',
}: AppLayoutProps) => {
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
      <NavBar
        items={navItems}
        activeId={activeNavId}
        actions={navActions}
        onItemClick={onNavItemClick}
        maxWidth={maxWidth}
      />
      <main className={styles.main}>
        <Box className={styles.container} maxWidth={maxWidth}>
          {children}
        </Box>
      </main>
    </div>
  );
};
