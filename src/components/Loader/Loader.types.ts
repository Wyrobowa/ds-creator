export type LoaderSize = 'sm' | 'md' | 'lg';
export type LoaderIntent = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface LoaderProps {
  size?: LoaderSize;
  intent?: LoaderIntent;
  className?: string;
}
