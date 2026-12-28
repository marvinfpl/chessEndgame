import {useEffect, useRef} from 'react';

interface Handlers {
    onFirst: () => void;
    onPrevious: () => void;
    onNext: () => void;
    onLast: () => void;
}

export function keyboardNavigation(handlers: Handlers) {
    const latest = useRef(handlers);
    useEffect(() => {
        latest.current = handlers;
    });

    useEffect(() => {
        function onKeyDown(e: KeyboardEvent) {
            if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
            if (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable='true']")) return;

            const h = latest.current;
            switch (e.key) {
                case "ArrowLeft": h.onPrevious(); break;
                case "ArrowRight": h.onNext(); break;
                case "Home": h.onFirst(); break;
                case "End": h.onLast(); break;
                default: return;
            }
            e.preventDefault();
        }
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);
}