import type { ReactNode } from 'react';

export interface SettingsLayoutProps {
  className?: string;
  maxWidth?: string | number;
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
