import clsx from 'clsx';

import styles from './Button.module.css';
import type { ButtonProps } from './Button.types.ts';

export const Button = ({
   size = 'md',
   variant = 'outline',
   intent = 'neutral',
   fullWidth = false,
   className,
   children,
   ...props
}: ButtonProps) => {
    return (
      <button
        type="button"
        className={clsx(
            styles.root, 
            styles[size], 
            styles[variant], 
            styles[intent], 
            fullWidth && styles.fullWidth,
            className
        )}
        {...props}
        >
        {children}
      </button>
    );
};
