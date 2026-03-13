import type { ReactNode, ElementType, HTMLAttributes } from 'react';

export type BoxPadding = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 14;
export type BoxMargin = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 14;

export type TextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'label'
  | 'code';

export type TextAlign = 'left' | 'center' | 'right' | 'justify';
export type FontWeight = 'regular' | 'medium' | 'bold';
export type TextColor =
  | 'main'
  | 'subtle'
  | 'subtle'
  | 'on-brand'
  | 'danger'
  | 'success'
  | 'warning'
  | 'info';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Additional class name */
  className?: string;
  /** The content to display */
  children: ReactNode;
  /** The typographic style to apply */
  variant?: TextVariant;
  /** The semantic HTML element to render */
  as?: ElementType;
  /** Text alignment */
  align?: TextAlign;
  /** Font weight override */
  weight?: FontWeight;
  /** Text color based on semantic tokens */
  color?: TextColor;
  /** If true, the text will not wrap and show ellipsis */
  noWrap?: boolean;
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
  /** Padding */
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
