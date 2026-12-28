interface MoveListProp {
    moves: string[];
    currentIndex: number;
    onSelect: (index: number) => void;
}

export function MoveList({ moves, currentIndex, onSelect }: MoveListProp) {
    const rows = Array.from({length: Math.ceil(moves.length / 2)}, (_, i) => i * 2);

    return (
        <ol className="grid grid-cols-[auto_1fr_1fr] gap-x-3 gap-y-1 text-sm">
            {rows.map((i) => (
                <li key={i} className="contents">
                    <span className="text-gray-400">{i / 2+1}.</span>
                    {[i, i+1].map((idx) => 
                    moves[idx] === undefined ? (
                        <span key={idx} />
                    ) : (
                        <button key={idx} type="button" onClick={() => onSelect(idx)} className={idx === currentIndex ? "rounded bg-gray-600 px-1 text-left" : "px-1 text-left"}>
                            {moves[idx]}
                        </button>
                        )
                    )}
                </li>
            ))}
        </ol>
    );
}