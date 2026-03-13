import clsx from 'clsx';
import type { CSSProperties } from 'react';

import styles from './Divider.module.css';
import type { DividerProps } from './Divider.types.ts';

const toCssValue = (value: number | string | undefined) =>
  typeof value === 'number' ? `${value}px` : value;

export const Divider = ({
  orientation = 'horizontal',
  thickness,
  length,
  spacing,
  inset,
  className,
  style,
  ...props
}: DividerProps) => {
  const dividerStyles: CSSProperties = {
    ...style,
    '--divider-thickness': toCssValue(thickness),
    '--divider-length': toCssValue(length),
    '--divider-spacing': toCssValue(spacing),
    '--divider-inset': toCssValue(inset),
  } as CSSProperties;

  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={clsx(styles.root, styles.vertical, className)}
        style={dividerStyles}
        {...props}
      />
    );
  }

  return (
    <hr
      className={clsx(styles.root, styles.horizontal, className)}
      style={dividerStyles}
      {...props}
    />
  );
};
