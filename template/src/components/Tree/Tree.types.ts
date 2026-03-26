import type { HTMLAttributes, ReactNode } from 'react';

export interface TreeProps extends HTMLAttributes<HTMLDivElement> {
  /** The data to be displayed in the tree */
  data: unknown;
  /** Additional class name */
  className?: string;
  /** Whether the tree items should be expanded by default */
  defaultExpanded?: boolean;
  /** Custom icon for expanded state */
  expandIcon?: ReactNode;
  /** Custom icon for collapsed state */
  collapseIcon?: ReactNode;
}

export * from './TreeItem.types';
