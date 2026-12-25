import type {ReactNode} from 'react';

interface ButtonProps {
    variant: "play" | "resign" | "replay";
    onClick: () => void;
    children: ReactNode;
}

export function Button({variant, onClick, children}: ButtonProps) {
    return <button className={variant} onClick={onClick}>{children}</button>;
}