interface MoveListProp {
    moves: string[];
}

export function MoveList({ moves }: MoveListProp) {
    return (
        <div>
            {moves.map((move, idx) => (
                <span key={idx}>
                    {idx + 1}. {move} {" "} {" "}   
                    {(idx + 1) % 2 === 0 && <br />}
                </span>
            ))}
        </div>
    );
}