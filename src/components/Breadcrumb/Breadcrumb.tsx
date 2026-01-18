import clsx from 'clsx';
import { Children, Fragment } from 'react';

import styles from './Breadcrumb.module.css';
import type { BreadcrumbProps, BreadcrumbItemProps } from './Breadcrumb.types.ts';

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

export const Breadcrumb = ({
  children,
  separator = '/',
  className,
  ...props
}: BreadcrumbProps) => {
  const items = Children.toArray(children);

  return (
    <nav aria-label="Breadcrumb" className={clsx(styles.root, className)} {...props}>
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
