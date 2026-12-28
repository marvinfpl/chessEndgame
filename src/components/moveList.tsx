import { useEffect, useRef } from "react";

interface MoveListProp {
    moves: string[];
    currentIndex: number;
    onSelect: (index: number) => void;
}

export function MoveList({ moves, currentIndex, onSelect }: MoveListProp) {
    const containerRef = useRef<HTMLDivElement>(null);
    const activeRef = useRef<HTMLButtonElement>(null);
    const rows = Array.from({length: Math.ceil(moves.length / 2)}, (_, i) => i * 2);

    useEffect(() => {
        const container = containerRef.current;
        const active = activeRef.current;
        if (!container) return;
        if (!active) {
            container.scrollTop = 0;
            return;
        }
        const top =active.offsetTop;
        const bottom = top + active.offsetHeight;
        if (top < container.scrollTop) container.scrollTop = top;
        else if (bottom > container.scrollTop + container.clientHeight) {
            container.scrollTop = bottom - container.clientHeight;
        }
    }, [currentIndex, moves.length]);

    return (
        <div ref={containerRef} tabIndex={0} aria-label="Move history" className="relative h-72 overflow-y-auto pr-2 [scrollbar-gutter:stable] [scrollbar-width:thin] [scrollbar-color:#4b5563_transparent]">
            {moves.length === 0 ? (
                <p>No moves yet</p>
            ): (
                <ol className="grid grid-cols-[auto_1fr_1fr] gap-x-3 gap-y-1 text-sm">
                    {rows.map((i) => (
                        <li key={i} className="contents">
                            <span className="text-gray-400">{i / 2+1}.</span>
                                {[i, i+1].map((idx) => 
                                moves[idx] === undefined ? (
                            <span key={idx} />
                    ) : (
                        <button key={idx} ref={idx === currentIndex ? activeRef : undefined} type="button" onClick={() => onSelect(idx)} className={idx === currentIndex ? "rounded bg-gray-600 px-1 text-left" : "px-1 text-left"}>
                            {moves[idx]}
                        </button>
                        )
                    )}
                </li>
            ))}
        </ol>
            )}
        </div>
    );
}