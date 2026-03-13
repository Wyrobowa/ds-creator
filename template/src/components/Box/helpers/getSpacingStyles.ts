import type { BoxPadding } from '../Box.types.ts';

export const getSpacingStyles = (
  type: 'padding' | 'margin',
  prop: BoxPadding | undefined,
  propX: BoxPadding | undefined,
  propY: BoxPadding | undefined,
  propTop: BoxPadding | undefined,
  propBottom: BoxPadding | undefined,
  propLeft: BoxPadding | undefined,
  propRight: BoxPadding | undefined
) => {
  const styles: Record<string, string | undefined> = {};

  if (typeof prop === 'string') {
    styles[type] = prop;
  }
  if (typeof propTop === 'string') {
    styles[`${type}Top`] = propTop;
  }
  if (typeof propBottom === 'string') {
    styles[`${type}Bottom`] = propBottom;
  }
  if (typeof propLeft === 'string') {
    styles[`${type}Left`] = propLeft;
  }
  if (typeof propRight === 'string') {
    styles[`${type}Right`] = propRight;
  }

  if (typeof propX === 'string') {
    styles[`${type}Left`] = propX;
    styles[`${type}Right`] = propX;
  }
  if (typeof propY === 'string') {
    styles[`${type}Top`] = propY;
    styles[`${type}Bottom`] = propY;
  }

  return styles;
};
