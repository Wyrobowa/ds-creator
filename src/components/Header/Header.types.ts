import type { ReactElement } from "react";

type User = {
    name: string;
};

export interface HeaderProps {
    logo?: ReactElement;
    title?: string;
    user?: User;
    onLogin?: () => void;
    onLogout?: () => void;
    onCreateAccount?: () => void;
}