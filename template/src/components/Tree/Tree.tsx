import clsx from 'clsx';
import type { TreeProps } from './Tree.types';
import styles from './Tree.module.css';
import { TreeItem } from './TreeItem';

export const Tree = ({
  data,
  className,
  defaultExpanded,
  expandIcon,
  collapseIcon,
  ...props
}: TreeProps) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      <TreeItem
        data={data}
        defaultExpanded={defaultExpanded}
        expandIcon={expandIcon}
        collapseIcon={collapseIcon}
        isRoot
      />
    </div>
  );
};

Tree.Item = TreeItem;
