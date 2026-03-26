import clsx from 'clsx';
import type { ListItemProps } from './ListItem.types';
import styles from './ListItem.module.css';

export const ListItem = ({ children, icon, className, ...props }: ListItemProps) => {
  return (
    <li className={clsx(styles.item, className)} {...props}>
      {icon && <span className={styles.iconWrapper}>{icon}</span>}
      <div className={styles.content}>{children}</div>
    </li>
  );
};
