import clsx from 'clsx';
import { useState } from 'react';

import styles from './Tabs.module.css';
import type { TabsProps } from './Tabs.types.ts';

export const Tabs = ({
  items,
  defaultActiveId,
  activeId: controlledActiveId,
  onChange,
  className,
  variant = 'line',
}: TabsProps) => {
  const [uncontrolledActiveId, setUncontrolledActiveId] = useState(
    defaultActiveId || (items.length > 0 ? items[0].id : '')
  );

  const activeId = controlledActiveId !== undefined ? controlledActiveId : uncontrolledActiveId;

  const handleTabClick = (id: string, disabled?: boolean) => {
    if (disabled) return;
    if (controlledActiveId === undefined) {
      setUncontrolledActiveId(id);
    }
    onChange?.(id);
  };

  const activeTab = items.find((item) => item.id === activeId);

  return (
    <div className={clsx(styles.root, className)}>
      <div
        role="tablist"
        className={clsx(styles.tabList, variant === 'pill' && styles.pillList)}
      >
        {items.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={item.id === activeId}
            aria-disabled={item.disabled}
            className={clsx(
              styles.tabItem,
              variant === 'pill' && styles.pillItem,
              item.id === activeId && styles.active,
              item.disabled && styles.disabled
            )}
            onClick={() => handleTabClick(item.id, item.disabled)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className={styles.tabPanel}>
        {activeTab?.content}
      </div>
    </div>
  );
};
