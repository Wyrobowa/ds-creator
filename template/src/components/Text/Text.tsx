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
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
