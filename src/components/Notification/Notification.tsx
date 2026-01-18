import clsx from 'clsx';

import styles from './Notification.module.css';
import type { NotificationProps } from './Notification.types.ts';
import { Button } from '../Button/Button.tsx';

export const Notification = ({
  intent = 'neutral',
  title,
  children,
  onClose,
  className,
  ...props
}: NotificationProps) => {
  return (
    <div
      className={clsx(styles.root, styles[intent], className)}
      role="alert"
      {...props}
    >
      <div className={styles.content}>
        {title && <div className={styles.title}>{title}</div>}
        <div className={styles.message}>{children}</div>
      </div>
      {onClose && (
        <Button
          variant="subtle"
          size="xs"
          onClick={onClose}
          className={styles.closeButton}
          aria-label="Close notification"
        >
          ✕
        </Button>
      )}
    </div>
  );
};
