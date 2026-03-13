import type { ReactNode } from 'react';

type User = {
  name: string;
};

export interface HeaderProps {
  id?: string;
  className?: string;
  maxWidth?: string | number;
  logo?: ReactNode;
  title?: string;
  user?: User;
  onLogin?: () => void;
  onLogout?: () => void;
  onCreateAccount?: () => void;
}
