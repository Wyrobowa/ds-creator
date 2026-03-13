import type { HTMLAttributes, ReactNode, ElementType } from 'react';

export type BoxPadding = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 14 | (string & {});
export type BoxMargin = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 14 | (string & {});
export type BoxGap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 14 | (string & {});
export type BoxDisplay = 'block' | 'flex' | 'inline-flex' | 'grid' | 'inline-block' | 'none';
export type BoxFlexDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';
export type BoxAlignItems = 'stretch' | 'flex-start' | 'center' | 'flex-end' | 'baseline';
export type BoxJustifyContent =
  | 'flex-start'
  | 'center'
  | 'flex-end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';

export type BoxBackgroundColor =
  | 'none'
  | 'main'
  | 'subtle'
  | 'info-subtle'
  | 'success-subtle'
  | 'warning-subtle'
  | 'danger-subtle';
export type BoxBorderColor = 'main' | 'subtle' | 'danger' | 'warning' | 'success' | 'info';
export type BoxBorderRadius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'full';

export interface BoxProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  as?: ElementType;
  display?: BoxDisplay;
  padding?: BoxPadding;
  paddingX?: BoxPadding;
  paddingY?: BoxPadding;
  paddingTop?: BoxPadding;
  paddingBottom?: BoxPadding;
  paddingLeft?: BoxPadding;
  paddingRight?: BoxPadding;
  margin?: BoxMargin;
  marginX?: BoxMargin;
  marginY?: BoxMargin;
  marginTop?: BoxMargin;
  marginBottom?: BoxMargin;
  marginLeft?: BoxMargin;
  marginRight?: BoxMargin;
  gap?: BoxGap;
  flexDirection?: BoxFlexDirection;
  alignItems?: BoxAlignItems;
  justifyContent?: BoxJustifyContent;
  className?: string;
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  flexGrow?: number | string;
  flexShrink?: number | string;
  flex?: number | string;
  fullWidth?: boolean;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  width?: string | number;
  height?: string | number;
  maxWidth?: string | number;
  gridTemplateColumns?: string;
  backgroundColor?: BoxBackgroundColor;
  border?: boolean;
  borderBottom?: boolean;
  borderColor?: BoxBorderColor;
  borderRadius?: BoxBorderRadius;
}
