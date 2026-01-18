import type { ReactNode } from 'react';

type User = {
    name: string;
};

export interface HeaderProps {
    logo?: ReactNode;
    title?: string;
    user?: User;
    onLogin?: () => void;
    onLogout?: () => void;
    onCreateAccount?: () => void;
}