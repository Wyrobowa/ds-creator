import clsx from 'clsx';

import styles from './Header.module.css';
import type { HeaderProps } from './Header.types.ts';
import { Button } from '../Button/Button.tsx';
import type { ButtonProps } from '../Button/Button.types.ts';

export const Header = ({
  id,
  logo,
  title,
  user,
  onLogin,
  onLogout,
  onCreateAccount,
  className,
  maxWidth,
}: HeaderProps) => {
  const buttonProps = { size: 'sm', intent: 'info' } as ButtonProps;

  return (
    <header id={id} className={clsx(styles.root, className)}>
      <div className={styles.container} style={{ maxWidth }}>
        <div className={clsx(styles.sideContainer, styles.leftSide)}>
          {logo}
          {title ? <h1 className={styles.title}>{title}</h1> : null}
        </div>
        <div className={clsx(styles.sideContainer, styles.rightSide)}>
          {user ? (
            <div className={styles.actions}>
              <span className={styles.welcome}>
                Welcome, <strong>{user.name}</strong>!
              </span>
              <Button {...buttonProps} onClick={onLogout} children="Log out" />
            </div>
          ) : (
            <div className={styles.actions}>
              {onLogin ? <Button {...buttonProps} onClick={onLogin} children="Log in" /> : null}
              {onCreateAccount ? (
                <Button
                  size="sm"
                  intent="info"
                  variant="solid"
                  onClick={onCreateAccount}
                  children="Sign up"
                />
              ) : null}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
