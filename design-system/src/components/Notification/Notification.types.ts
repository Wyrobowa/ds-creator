import type { HTMLAttributes, ReactNode } from 'react';

export type NotificationIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface NotificationProps extends HTMLAttributes<HTMLDivElement> {
  intent?: NotificationIntent;
  title?: string;
  children: ReactNode;
  onClose?: () => void;
}
