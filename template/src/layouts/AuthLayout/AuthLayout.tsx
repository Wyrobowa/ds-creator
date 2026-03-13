import clsx from 'clsx';

import styles from './AuthLayout.module.css';
import type { AuthLayoutProps } from './AuthLayout.types.tsx';
import { Box } from '../../components/Box/Box.tsx';
import { Text } from '../../components/Text/Text.tsx';

export const AuthLayout = ({ logo, title, description, children, className }: AuthLayoutProps) => {
  return (
    <Box className={clsx(styles.root, className)}>
      <Box className={styles.card}>
        <Box className={styles.header}>
          {logo && <Box className={styles.logo}>{logo}</Box>}
          {title && (
            <Text variant="h3" as="h1" className={styles.title}>
              {title}
            </Text>
          )}
          {description && (
            <Text variant="body-sm" color="subtle" className={styles.description}>
              {description}
            </Text>
          )}
        </Box>
        <Box className={styles.content}>{children}</Box>
      </Box>
    </Box>
  );
};
