import clsx from 'clsx';
import { useState, useId } from 'react';

import styles from './Accordion.module.css';
import type { AccordionProps } from './Accordion.types.ts';

export const Accordion = ({
  items,
  allowMultiple = false,
  defaultExpanded = [],
  variant = 'default',
  size = 'md',
  className,
  id,
}: AccordionProps) => {
  const baseId = useId();
  const componentId = id ?? `ds-accordion-${baseId}`;
  const [expandedItems, setExpandedItems] = useState<string[]>(defaultExpanded);

  const toggleItem = (id: string) => {
    setExpandedItems((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (allowMultiple) {
        return [...prev, id];
      }
      return [id];
    });
  };

  return (
    <div id={componentId} className={clsx(styles.root, styles[variant], styles[size], className)}>
      {items.map((item) => {
        const isExpanded = expandedItems.includes(item.id);

        return (
          <div key={item.id} className={styles.item}>
            <button
              type="button"
              id={`${componentId}-header-${item.id}`}
              className={styles.header}
              onClick={() => toggleItem(item.id)}
              disabled={item.isDisabled}
              aria-expanded={isExpanded}
              aria-controls={`${componentId}-content-${item.id}`}
            >
              <span>{item.title}</span>
              <span className={clsx(styles.icon, isExpanded && styles.iconExpanded)}>▼</span>
            </button>
            <div
              id={`${componentId}-content-${item.id}`}
              role="region"
              aria-labelledby={`${componentId}-header-${item.id}`}
              className={clsx(styles.contentWrapper, isExpanded && styles.contentExpanded)}
            >
              <div className={styles.content}>
                <div className={clsx(styles.contentBody, isExpanded && styles.contentBodyExpanded)}>
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
