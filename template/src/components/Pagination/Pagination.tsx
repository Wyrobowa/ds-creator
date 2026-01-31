import clsx from 'clsx';
import { useId, useMemo, useState } from 'react';

import styles from './Pagination.module.css';
import type { PaginationProps } from './Pagination.types.ts';
import { Button } from '../Button/Button.tsx';

type PageItem = number | 'ellipsis';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const range = (start: number, end: number) => {
  const items: number[] = [];
  for (let i = start; i <= end; i += 1) {
    items.push(i);
  }
  return items;
};

const getPageItems = (
  count: number,
  page: number,
  siblingCount: number,
  boundaryCount: number,
  showEllipsis: boolean
): PageItem[] => {
  if (count <= 0) {
    return [];
  }

  if (!showEllipsis) {
    return range(1, count);
  }

  const totalNumbers = siblingCount * 2 + 1;
  const totalBlocks = totalNumbers + boundaryCount * 2 + 2;

  if (count <= totalBlocks) {
    return range(1, count);
  }

  const startPages = range(1, Math.min(boundaryCount, count));
  const endPages = range(Math.max(count - boundaryCount + 1, boundaryCount + 1), count);

  const leftSiblingIndex = Math.max(page - siblingCount, boundaryCount + 2);
  const rightSiblingIndex = Math.min(page + siblingCount, count - boundaryCount - 1);

  const showLeftEllipsis = leftSiblingIndex > boundaryCount + 2;
  const showRightEllipsis = rightSiblingIndex < count - boundaryCount - 1;

  const items: PageItem[] = [...startPages];

  const middleStart = showLeftEllipsis ? leftSiblingIndex : boundaryCount + 1;
  const middleEnd = showRightEllipsis ? rightSiblingIndex : count - boundaryCount;

  if (showLeftEllipsis) {
    items.push('ellipsis');
  }

  if (middleStart <= middleEnd) {
    items.push(...range(middleStart, middleEnd));
  }

  if (showRightEllipsis) {
    items.push('ellipsis');
  }

  items.push(...endPages);

  return items;
};

export const Pagination = ({
  id,
  count,
  page,
  defaultPage = 1,
  onPageChange,
  onFirstClick,
  onLastClick,
  onNextClick,
  onPrevClick,
  siblingCount = 1,
  boundaryCount = 1,
  showFirstLast = true,
  showPrevNext = true,
  showEllipsis = true,
  disabled = false,
  size = 'sm',
  variant = 'outline',
  intent = 'neutral',
  activeVariant = 'solid',
  activeIntent,
  labels,
  ariaLabel = 'Pagination',
  getPageLabel,
  className,
}: PaginationProps) => {
  const baseId = useId();
  const componentId = id ?? `ds-pagination-${baseId}`;
  const [internalPage, setInternalPage] = useState(defaultPage);

  const safeCount = Math.max(0, count);
  const currentPage = clamp(page ?? internalPage, 1, Math.max(1, safeCount));

  const pageItems = useMemo(
    () => getPageItems(safeCount, currentPage, siblingCount, boundaryCount, showEllipsis),
    [safeCount, currentPage, siblingCount, boundaryCount, showEllipsis]
  );

  const handlePageChange = (nextPage: number) => {
    if (disabled || nextPage === currentPage) {
      return;
    }
    if (page === undefined) {
      setInternalPage(nextPage);
    }
    onPageChange?.(nextPage);
  };

  const handleFirst = () => {
    const target = 1;
    handlePageChange(target);
    onFirstClick?.(target);
  };

  const handleLast = () => {
    const target = safeCount;
    handlePageChange(target);
    onLastClick?.(target);
  };

  const handlePrev = () => {
    const target = Math.max(1, currentPage - 1);
    handlePageChange(target);
    onPrevClick?.(target);
  };

  const handleNext = () => {
    const target = Math.min(safeCount, currentPage + 1);
    handlePageChange(target);
    onNextClick?.(target);
  };

  if (safeCount <= 0) {
    return null;
  }

  return (
    <nav id={componentId} aria-label={ariaLabel} className={clsx(styles.root, className)}>
      <ul className={styles.list}>
        {showFirstLast && (
          <li className={styles.item}>
            <Button
              size={size}
              variant={variant}
              intent={intent}
              className={styles.pageButton}
              onClick={handleFirst}
              disabled={disabled || currentPage === 1}
              aria-label="Go to first page"
            >
              {labels?.first ?? 'First'}
            </Button>
          </li>
        )}
        {showPrevNext && (
          <li className={styles.item}>
            <Button
              size={size}
              variant={variant}
              intent={intent}
              className={styles.pageButton}
              onClick={handlePrev}
              disabled={disabled || currentPage === 1}
              aria-label="Go to previous page"
            >
              {labels?.prev ?? 'Prev'}
            </Button>
          </li>
        )}
        {pageItems.map((item, index) => {
          if (item === 'ellipsis') {
            return (
              <li key={`ellipsis-${index}`} className={styles.item} aria-hidden="true">
                <span className={styles.ellipsis}>…</span>
              </li>
            );
          }

          const isCurrent = item === currentPage;
          const ariaLabelText =
            getPageLabel?.(item, isCurrent) ?? `Page ${item}${isCurrent ? ', current page' : ''}`;

          return (
            <li key={item} className={styles.item}>
              <Button
                size={size}
                variant={isCurrent ? activeVariant : variant}
                intent={isCurrent ? (activeIntent ?? intent) : intent}
                className={styles.pageButton}
                onClick={() => handlePageChange(item)}
                disabled={disabled}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={ariaLabelText}
              >
                {item}
              </Button>
            </li>
          );
        })}
        {showPrevNext && (
          <li className={styles.item}>
            <Button
              size={size}
              variant={variant}
              intent={intent}
              className={styles.pageButton}
              onClick={handleNext}
              disabled={disabled || currentPage === safeCount}
              aria-label="Go to next page"
            >
              {labels?.next ?? 'Next'}
            </Button>
          </li>
        )}
        {showFirstLast && (
          <li className={styles.item}>
            <Button
              size={size}
              variant={variant}
              intent={intent}
              className={styles.pageButton}
              onClick={handleLast}
              disabled={disabled || currentPage === safeCount}
              aria-label="Go to last page"
            >
              {labels?.last ?? 'Last'}
            </Button>
          </li>
        )}
      </ul>
    </nav>
  );
};
