import type { ReactNode, HTMLAttributes } from 'react';
import type { BoxPadding, BoxMargin } from '../Box/Box.types';

export type ListVariant = 'unordered' | 'ordered' | 'none';

export interface ListProps extends HTMLAttributes<HTMLUListElement | HTMLOListElement> {
  /** The content of the list, usually ListItem components */
  children: ReactNode;
  /** The visual variant of the list */
  variant?: ListVariant;
  /** Spacing between list items */
  spacing?: BoxPadding;
  /** Additional class name */
  className?: string;
  /** Margin for the entire list */
  margin?: BoxMargin;
  /** Horizontal margin */
  marginX?: BoxMargin;
  /** Vertical margin */
  marginY?: BoxMargin;
  /** Top margin */
  marginTop?: BoxMargin;
  /** Bottom margin */
  marginBottom?: BoxMargin;
  /** Left margin */
  marginLeft?: BoxMargin;
  /** Right margin */
  marginRight?: BoxMargin;
  /** Padding for the entire list */
  padding?: BoxPadding;
  /** Horizontal padding */
  paddingX?: BoxPadding;
  /** Vertical padding */
  paddingY?: BoxPadding;
  /** Top padding */
  paddingTop?: BoxPadding;
  /** Bottom padding */
  paddingBottom?: BoxPadding;
  /** Left padding */
  paddingLeft?: BoxPadding;
  /** Right padding */
  paddingRight?: BoxPadding;
}

export * from './ListItem.types';
