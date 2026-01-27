import clsx from 'clsx';
import { useState, useRef } from 'react';

import styles from './Tooltip.module.css';
import type { TooltipProps } from './Tooltip.types.ts';

export const Tooltip = ({
  content,
  children,
  position = 'top',
  variant = 'dark',
  delay = 200,
  className,
}: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const showTooltip = () => {
    timeoutRef.current = window.setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  return (
    <div
      className={clsx(styles.root, className)}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
    >
      <div className={styles.trigger}>{children}</div>
      {isVisible && (
        <div
          className={clsx(
            styles.tooltip,
            styles[position],
            styles[variant],
            isVisible && styles.visible
          )}
        >
          {content}
        </div>
      )}
    </div>
  );
};
