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
  m,
  mx,
  my,
  mt,
  mb,
  ml,
  mr,
  gap,
  flexDirection,
  alignItems,
  justifyContent,
  flexWrap,
  flexGrow,
  flexShrink,
  flex,
  fullWidth,
  textAlign,
  width,
  height,
  gridTemplateColumns,
  backgroundColor,
  border,
  borderBottom,
  borderColor,
  borderRadius,
  className,
  style,
  ...props
}: BoxProps) => {
  const boxStyles = {
    ...style,
    flexGrow,
    flexShrink,
    flex,
    width,
    height,
    gridTemplateColumns,
  };

  return (
    <Component
      className={clsx(
        styles.box,
        display && styles[`display-${display}`],
        textAlign && styles[`textAlign-${textAlign}`],
        padding !== undefined && styles[`p-${padding}`],
        paddingX !== undefined && styles[`px-${paddingX}`],
        paddingY !== undefined && styles[`py-${paddingY}`],
        paddingTop !== undefined && styles[`pt-${paddingTop}`],
        paddingBottom !== undefined && styles[`pb-${paddingBottom}`],
        paddingLeft !== undefined && styles[`pl-${paddingLeft}`],
        paddingRight !== undefined && styles[`pr-${paddingRight}`],
        m !== undefined && styles[`m-${m}`],
        mx !== undefined && styles[`mx-${mx}`],
        my !== undefined && styles[`my-${my}`],
        mt !== undefined && styles[`mt-${mt}`],
        mb !== undefined && styles[`mb-${mb}`],
        ml !== undefined && styles[`ml-${ml}`],
        mr !== undefined && styles[`mr-${mr}`],
        gap !== undefined && styles[`gap-${gap}`],
        flexDirection && styles[`flexDirection-${flexDirection}`],
        alignItems && styles[`alignItems-${alignItems}`],
        justifyContent && styles[`justifyContent-${justifyContent}`],
        flexWrap && styles[`flexWrap-${flexWrap}`],
        backgroundColor && styles[`bg-${backgroundColor}`],
        border && styles.border,
        borderBottom && styles.borderBottom,
        borderColor && styles[`borderColor-${borderColor}`],
        borderRadius && styles[`borderRadius-${borderRadius}`],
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
