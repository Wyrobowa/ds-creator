import clsx from 'clsx';
import type { ElementType } from 'react';

import styles from './Text.module.css';
import type { TextProps, TextVariant } from './Text.types.ts';

const variantElementMap: Record<TextVariant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  'body-lg': 'p',
  'body-md': 'p',
  'body-sm': 'p',
  label: 'span',
  code: 'code',
};

export const Text = ({
  children,
  variant = 'body-md',
  as,
  align,
  weight,
  color,
  noWrap,
  className,
  padding,
  paddingX,
  paddingY,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  margin,
  marginX,
  marginY,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  ...props
}: TextProps) => {
  const Component = as || variantElementMap[variant] || 'span';

  return (
    <Component
      className={clsx(
        styles.root,
        styles[variant],
        align && styles[align],
        weight && styles[weight],
        color && styles[`color-${color}`],
        noWrap && styles.noWrap,
        padding !== undefined && styles[`p-${padding}`],
        paddingX !== undefined && styles[`px-${paddingX}`],
        paddingY !== undefined && styles[`py-${paddingY}`],
        paddingTop !== undefined && styles[`pt-${paddingTop}`],
        paddingBottom !== undefined && styles[`pb-${paddingBottom}`],
        paddingLeft !== undefined && styles[`pl-${paddingLeft}`],
        paddingRight !== undefined && styles[`pr-${paddingRight}`],
        margin !== undefined && styles[`margin-${margin}`],
        marginX !== undefined && styles[`marginX-${marginX}`],
        marginY !== undefined && styles[`marginY-${marginY}`],
        marginTop !== undefined && styles[`marginTop-${marginTop}`],
        marginBottom !== undefined && styles[`marginBottom-${marginBottom}`],
        marginLeft !== undefined && styles[`marginLeft-${marginLeft}`],
        marginRight !== undefined && styles[`marginRight-${marginRight}`],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
