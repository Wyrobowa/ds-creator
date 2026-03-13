import type { ReactNode } from 'react';

export interface DashboardLayoutProps {
  className?: string;
  maxWidth?: string | number;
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
