import type { ReactNode } from 'react';

export interface TreeItemProps {
  /** The data to be displayed in the tree item */
  data: unknown;
  /** Label for the tree item (e.g., object key) */
  label?: string;
  /** Whether the tree items should be expanded by default */
  defaultExpanded?: boolean;
  /** Custom icon for expanded state */
  expandIcon?: ReactNode;
  /** Custom icon for collapsed state */
  collapseIcon?: ReactNode;
  /** Whether the tree item is a root element */
  isRoot?: boolean;
}
