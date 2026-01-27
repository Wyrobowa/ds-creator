import type { ReactNode } from 'react';

import type { NavBarItem } from '../../components/NavBar/NavBar.types.ts';

export interface AppLayoutProps {
  /**
   * Header logo element
   */
  headerLogo?: ReactNode;
  /**
   * Header title
   */
  headerTitle?: string;
  /**
   * Current user object for the Header
   */
  user?: { name: string };
  /**
   * NavBar navigation items
   */
  navItems: NavBarItem[];
  /**
   * Active NavBar item ID
   */
  activeNavId?: string;
  /**
   * NavBar actions (right side)
   */
  navActions?: ReactNode;
  /**
   * Content to display in the main area
   */
  children: ReactNode;
  /**
   * Callback for header login
   */
  onLogin?: () => void;
  /**
   * Callback for header logout
   */
  onLogout?: () => void;
  /**
   * Callback for header create account
   */
  onCreateAccount?: () => void;
  /**
   * Callback for nav item click
   */
  onNavItemClick?: (id: string) => void;
}
