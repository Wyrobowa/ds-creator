import clsx from 'clsx';
import { Children, Fragment } from 'react';

import styles from './Breadcrumbs.module.css';
import type { BreadcrumbsProps, BreadcrumbItemProps } from './Breadcrumbs.types.ts';

export const BreadcrumbItem = ({
  href,
  isCurrent,
  children,
  className,
  ...props
}: BreadcrumbItemProps) => {
  const Component = href && !isCurrent ? 'a' : 'span';

  return (
    <li className={styles.item}>
      <Component
        href={href}
        className={clsx(
          styles.link,
          isCurrent && styles.current,
          className
        )}
        aria-current={isCurrent ? 'page' : undefined}
        {...props}
      >
        {children}
      </Component>
    </li>
  );
};

export const Breadcrumbs = ({
  children,
  separator = '/',
  className,
  ...props
}: BreadcrumbsProps) => {
  const items = Children.toArray(children);

  return (
    <nav aria-label="Breadcrumbs" className={clsx(styles.root, className)} {...props}>
      <ol className={styles.list}>
        {items.map((item, index) => (
          <Fragment key={index}>
            {item}
            {index < items.length - 1 && (
              <li className={styles.separator} aria-hidden="true">
                {separator}
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </nav>
  );
};
