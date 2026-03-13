import type { ReactNode } from 'react';

export interface AuthLayoutProps {
  className?: string;
  logo?: ReactNode;
  title?: string;
  description?: string;
  children: ReactNode;
}
