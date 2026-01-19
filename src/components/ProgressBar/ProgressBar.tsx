import clsx from 'clsx';

import styles from './ProgressBar.module.css';
import type { ProgressBarProps } from './ProgressBar.types';

export const ProgressBar = ({
  value,
  max = 100,
  size = 'md',
  intent = 'info',
  showLabel = false,
  label,
  className,
}: ProgressBarProps) => {
  const percentage = Math.min(Math.max(0, (value / max) * 100), 100);

  return (
    <div className={clsx(styles.wrapper, styles[size], styles[intent], className)}>
      {(label || showLabel) && (
        <div className={styles.labelWrapper}>
          {label && <span className={styles.label}>{label}</span>}
          {showLabel && <span className={styles.percentage}>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div
        className={styles.progressRoot}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={styles.indicator}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
