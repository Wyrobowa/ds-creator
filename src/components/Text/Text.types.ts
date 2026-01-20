import type { ReactNode, ElementType, HTMLAttributes } from 'react';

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
}
