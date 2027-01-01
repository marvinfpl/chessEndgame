import {type ReactNode, type FocusEventHandler} from 'react';

interface ButtonProps {
    variant: "play" | "resign" | "clickedResign" | "replay" | "secondary";
    onClick: () => void;
    onBlur?: FocusEventHandler<HTMLButtonElement>;
    children: ReactNode;
}

export function Button({variant, onClick, onBlur, children}: ButtonProps) {
    return <button className={variant} onClick={onClick} onBlur={onBlur} >{children}</button>;
}

