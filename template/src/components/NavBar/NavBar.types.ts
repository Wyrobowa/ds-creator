import type { ReactNode } from 'react';

export interface NavBarItem {
  id: string;
  label: ReactNode;
  href?: string;
  disabled?: boolean;
}

export interface NavBarProps {
  id?: string;
  /**
   * The list of navigation items
   */
  items: NavBarItem[];
  /**
   * The ID of the currently active item
   */
  activeId?: string;
  /**
   * Optional logo or branding element
   */
  logo?: ReactNode;
  /**
   * Optional elements to show on the right side (e.g., user menu, search)
   */
  actions?: ReactNode;
  /**
   * Callback fired when an item is clicked
   */
  onItemClick?: (id: string) => void;
  /**
   * Additional class names
   */
  className?: string;
  /**
   * Optional max width for the container
   */
  maxWidth?: string | number;
}
