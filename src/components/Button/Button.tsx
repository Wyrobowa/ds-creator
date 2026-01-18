import clsx from 'clsx';

import styles from './Button.module.css';
import type { ButtonProps } from './Button.types.ts';

export const Button = ({
   size = 'md',
   variant = 'secondary',
   intent = 'neutral',
   className,
   children,
   ...props
}: ButtonProps) => {
    return (
        <button
          type="button"
          className={clsx(styles.root, styles[size], styles[variant], styles[intent], className)}
          {...props}
        >
            {children}
        </button>
    );
};
