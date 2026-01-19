import clsx from 'clsx';

import styles from './Box.module.css';
import type { BoxProps } from './Box.types.ts';

export const Box = ({
  children,
  as: Component = 'div',
  display,
  padding,
  paddingX,
  paddingY,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  gap,
  flexDirection,
  alignItems,
  justifyContent,
  flexWrap,
  flexGrow,
  flexShrink,
  fullWidth,
  className,
  style,
  ...props
}: BoxProps) => {
  const boxStyles = {
    ...style,
    flexGrow,
    flexShrink,
  };

  return (
    <Component
      className={clsx(
        styles.box,
        display && styles[`display-${display}`],
        padding !== undefined && styles[`p-${padding}`],
        paddingX !== undefined && styles[`px-${paddingX}`],
        paddingY !== undefined && styles[`py-${paddingY}`],
        paddingTop !== undefined && styles[`pt-${paddingTop}`],
        paddingBottom !== undefined && styles[`pb-${paddingBottom}`],
        paddingLeft !== undefined && styles[`pl-${paddingLeft}`],
        paddingRight !== undefined && styles[`pr-${paddingRight}`],
        gap !== undefined && styles[`gap-${gap}`],
        flexDirection && styles[`flexDirection-${flexDirection}`],
        alignItems && styles[`alignItems-${alignItems}`],
        justifyContent && styles[`justifyContent-${justifyContent}`],
        flexWrap && styles[`flexWrap-${flexWrap}`],
        fullWidth && styles.fullWidth,
        className
      )}
      style={boxStyles}
      {...props}
    >
      {children}
    </Component>
  );
};
