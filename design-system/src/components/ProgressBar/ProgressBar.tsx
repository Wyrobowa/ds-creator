import clsx from 'clsx';
import { useId } from 'react';

import styles from './ProgressBar.module.css';
import type { ProgressBarProps } from './ProgressBar.types.ts';

export const ProgressBar = ({
  value,
  max = 100,
  size = 'md',
  intent = 'info',
  showLabel = false,
  label,
  className,
  id,
}: ProgressBarProps) => {
  const baseId = useId();
  const componentId = id ?? `ds-progressbar-${baseId}`;
  const safeMax = max > 0 ? max : 0;
  const clampedValue = Math.min(Math.max(0, value), safeMax);
  const percentage = safeMax > 0 ? Math.min(Math.max(0, (clampedValue / safeMax) * 100), 100) : 0;
  const labelId = label ? `${componentId}-label` : undefined;

  return (
    <div id={componentId} className={clsx(styles.wrapper, styles[size], styles[intent], className)}>
      {(label || showLabel) && (
        <div className={styles.labelWrapper}>
          {label && (
            <span id={labelId} className={styles.label}>
              {label}
            </span>
          )}
          {showLabel && <span className={styles.percentage}>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div
        className={styles.progressRoot}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-labelledby={labelId}
        aria-label={label ? undefined : 'Progress'}
      >
        <div className={styles.indicator} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
};
