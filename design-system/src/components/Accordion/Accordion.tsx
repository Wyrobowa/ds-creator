import clsx from 'clsx';
import { useState } from 'react';

import styles from './Accordion.module.css';
import type { AccordionProps } from './Accordion.types.ts';

export const Accordion = ({
  items,
  allowMultiple = false,
  defaultExpanded = [],
  className,
}: AccordionProps) => {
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
    <div className={clsx(styles.root, className)}>
      {items.map((item) => {
        const isExpanded = expandedItems.includes(item.id);
        return (
          <div key={item.id} className={styles.item}>
            <button
              type="button"
              className={styles.header}
              onClick={() => toggleItem(item.id)}
              disabled={item.isDisabled}
              aria-expanded={isExpanded}
            >
              <span>{item.title}</span>
              <span className={clsx(styles.icon, isExpanded && styles.iconExpanded)}>▼</span>
            </button>
            {isExpanded && <div className={styles.content}>{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
};
