import clsx from 'clsx';
import { useEffect, useMemo, useRef, useState } from 'react';

import styles from './Accordion.module.css';
import type { AccordionProps } from './Accordion.types.ts';

export const Accordion = ({
  items,
  allowMultiple = false,
  defaultExpanded = [],
  variant = 'default',
  size = 'md',
  showPeek = false,
  peekHeight = '3rem',
  className,
}: AccordionProps) => {
  const [expandedItems, setExpandedItems] = useState<string[]>(defaultExpanded);
  const [contentHeights, setContentHeights] = useState<Record<string, number>>({});

  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});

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

  const { requestedPeekCss, requestedPeekPx } = useMemo(() => {
    if (typeof peekHeight === 'number') {
      return { requestedPeekCss: `${peekHeight}px`, requestedPeekPx: peekHeight };
    }

    // Only cap pixel-based values. For other CSS units (e.g. `rem`, `%`), we keep the value.
    const trimmed = peekHeight.trim();
    const pxMatch = trimmed.match(/^(-?\d*\.?\d+)px$/);
    if (pxMatch) {
      return { requestedPeekCss: trimmed, requestedPeekPx: Number(pxMatch[1]) };
    }

    return { requestedPeekCss: peekHeight, requestedPeekPx: null as number | null };
  }, [peekHeight]);

  useEffect(() => {
    const observers: ResizeObserver[] = [];

    for (const item of items) {
      const el = contentRefs.current[item.id];
      if (!el) {
        continue;
      }

      const update = () => {
        const nextHeight = el.scrollHeight;
        setContentHeights((prev) =>
          prev[item.id] === nextHeight ? prev : { ...prev, [item.id]: nextHeight }
        );
      };

      update();

      const ro = new ResizeObserver(update);
      ro.observe(el);
      observers.push(ro);
    }

    return () => {
      for (const ro of observers) {
        ro.disconnect();
      }
    };
  }, [items]);

  return (
    <div className={clsx(styles.root, styles[variant], styles[size], className)}>
      {items.map((item) => {
        const isExpanded = expandedItems.includes(item.id);
        const isPeeking = showPeek && !isExpanded;

        const measuredContentHeight = contentHeights[item.id];
        const effectivePeekPx =
          isPeeking &&
          requestedPeekPx !== null &&
          typeof measuredContentHeight === 'number' &&
          Number.isFinite(measuredContentHeight)
            ? Math.min(requestedPeekPx, measuredContentHeight)
            : null;

        const effectivePeekCss =
          effectivePeekPx !== null ? `${effectivePeekPx}px` : requestedPeekCss;
        return (
          <div
            key={item.id}
            className={clsx(styles.item, isPeeking && styles.peek)}
            style={
              isPeeking
                ? ({ '--ds-accordion-peek-height': effectivePeekCss } as React.CSSProperties)
                : {}
            }
          >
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
            <div className={clsx(styles.contentWrapper, isExpanded && styles.contentExpanded)}>
              <div
                className={styles.content}
                ref={(el) => {
                  contentRefs.current[item.id] = el;
                }}
              >
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
