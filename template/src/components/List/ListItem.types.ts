import type { ReactNode, HTMLAttributes } from 'react';

export interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
  /** The content of the list item */
  children: ReactNode;
  /** Additional class name */
  className?: string;
  /** Optional icon or element to display before the content */
  icon?: ReactNode;
}
