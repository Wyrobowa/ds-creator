import clsx from 'clsx';

import styles from './Table.module.css';
import type {
  TableProps,
  TableHeaderProps,
  TableBodyProps,
  TableFooterProps,
  TableRowProps,
  TableHeadProps,
  TableCellProps,
} from './Table.types.ts';

export const Table = ({
  children,
  className,
  striped,
  hoverable,
  dense,
  isLoading,
  ...props
}: TableProps) => {
  return (
    <div className={clsx(styles.wrapper, isLoading && styles.loading, className)}>
      <table
        className={clsx(
          styles.table,
          striped && styles.striped,
          hoverable && styles.hoverable,
          dense && styles.dense
        )}
        aria-busy={isLoading || undefined}
        {...props}
      >
        {children}
      </table>
    </div>
  );
};

export const TableHeader = ({ children, className, ...props }: TableHeaderProps) => (
  <thead className={clsx(styles.thead, className)} {...props}>
    {children}
  </thead>
);

export const TableBody = ({ children, className, ...props }: TableBodyProps) => (
  <tbody className={clsx(styles.tbody, className)} {...props}>
    {children}
  </tbody>
);

export const TableFooter = ({ children, className, ...props }: TableFooterProps) => (
  <tfoot className={clsx(styles.tfoot, className)} {...props}>
    {children}
  </tfoot>
);

export const TableRow = ({ children, className, ...props }: TableRowProps) => (
  <tr className={clsx(styles.tr, className)} {...props}>
    {children}
  </tr>
);

export const TableHead = ({ children, className, align, ...props }: TableHeadProps) => (
  <th className={clsx(styles.th, align && styles[`align-${align}`], className)} {...props}>
    {children}
  </th>
);

export const TableCell = ({ children, className, align, ...props }: TableCellProps) => (
  <td className={clsx(styles.td, align && styles[`align-${align}`], className)} {...props}>
    {children}
  </td>
);
