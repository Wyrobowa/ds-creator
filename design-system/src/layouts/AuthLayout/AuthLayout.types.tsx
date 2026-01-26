import type { ReactNode } from 'react';

export interface AuthLayoutProps {
  logo?: ReactNode;
  title?: string;
  description?: string;
  children: ReactNode;
}
