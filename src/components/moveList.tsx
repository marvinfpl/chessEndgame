interface MoveListProp {
    moves: string[];
}

export function MoveList({ moves }: MoveListProp) {
    return (
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 w-1/3 bg-gray-500">
            {moves.map((move, idx) => (
                <span key={idx}>
                    {idx%2===0 && `${Math.floor(idx/2)+1}.`}
                    {move}
                </span>
            ))}
        </div>
    );
}