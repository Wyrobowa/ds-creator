import clsx from 'clsx';

import styles from './NavBar.module.css';
import type { NavBarProps } from './NavBar.types.ts';

/**
 * NavBar is a navigation component typically used for application-wide navigation.
 * It differs from Header as it focuses on navigational links rather than just branding and user actions.
 */
export const NavBar = ({
  id,
  items,
  activeId,
  logo,
  actions,
  onItemClick,
  className,
  maxWidth,
}: NavBarProps) => {
  return (
    <nav id={id} className={clsx(styles.root, className)}>
      <div className={styles.container} style={{ maxWidth }}>
        {logo && <div className={styles.leftSection}>{logo}</div>}

        <div className={styles.nav}>
          <ul className={styles.navList}>
            {items.map((item) => (
              <li key={item.id} className={styles.navItem}>
                <button
                  type="button"
                  className={clsx(
                    styles.navLink,
                    activeId === item.id && styles.active,
                    item.disabled && styles.disabled
                  )}
                  onClick={() => !item.disabled && onItemClick?.(item.id)}
                  disabled={item.disabled}
                  aria-current={activeId === item.id ? 'page' : undefined}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {actions && <div className={styles.rightSection}>{actions}</div>}
      </div>
    </nav>
  );
};
