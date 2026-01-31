import clsx from 'clsx';
import { useId, useState, useRef, type KeyboardEvent } from 'react';

import styles from './Tabs.module.css';
import type { TabsProps } from './Tabs.types.ts';

export const Tabs = ({
  items,
  defaultActiveId,
  activeId: controlledActiveId,
  onChange,
  className,
  variant = 'line',
  id,
}: TabsProps) => {
  const baseId = useId();
  const componentId = id ?? `ds-tabs-${baseId}`;
  const [uncontrolledActiveId, setUncontrolledActiveId] = useState(
    defaultActiveId || (items.length > 0 ? items[0].id : '')
  );

  const activeId = controlledActiveId !== undefined ? controlledActiveId : uncontrolledActiveId;
  const tabListRef = useRef<HTMLDivElement>(null);

  const handleTabClick = (id: string, disabled?: boolean) => {
    if (disabled) {
      return;
    }
    if (controlledActiveId === undefined) {
      setUncontrolledActiveId(id);
    }
    onChange?.(id);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const enabledTabs = items.filter((item) => !item.disabled);
    const currentIndex = enabledTabs.findIndex((item) => item.id === activeId);

    let nextIndex = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % enabledTabs.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + enabledTabs.length) % enabledTabs.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = enabledTabs.length - 1;
    }

    if (nextIndex !== -1) {
      e.preventDefault();
      const nextId = enabledTabs[nextIndex].id;
      handleTabClick(nextId);

      // Focus the new tab
      const tabElements = tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      const nextTabElement = Array.from(tabElements || []).find(
        (el) => el.getAttribute('data-id') === nextId
      );
      nextTabElement?.focus();
    }
  };

  const activeTab = items.find((item) => item.id === activeId);

  return (
    <div id={componentId} className={clsx(styles.root, className)}>
      <div
        role="tablist"
        ref={tabListRef}
        className={clsx(styles.tabList, variant === 'pill' && styles.pillList)}
        onKeyDown={handleKeyDown}
      >
        {items.map((item) => {
          const isSelected = item.id === activeId;
          const isDisabled = Boolean(item.disabled);
          const tabIndex = isDisabled ? -1 : isSelected ? 0 : -1;
          return (
            <button
              key={item.id}
              role="tab"
              id={`${componentId}-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`${componentId}-panel-${item.id}`}
              aria-disabled={isDisabled}
              tabIndex={tabIndex}
              disabled={isDisabled}
              data-id={item.id}
              className={clsx(
                styles.tabItem,
                variant === 'pill' && styles.pillItem,
                isSelected && styles.active,
                isDisabled && styles.disabled
              )}
              onClick={() => handleTabClick(item.id, isDisabled)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`${componentId}-panel-${activeId}`}
        aria-labelledby={`${componentId}-tab-${activeId}`}
        className={styles.tabPanel}
        tabIndex={0}
      >
        {activeTab?.content}
      </div>
    </div>
  );
};
