import { Chess } from "chess.js";

interface MoveNavigationProps {
    onFirst: () => void,
    onPrevious: () => void,
    onNext: () => void,
    onLast: () => void,
    canGoPrevious: boolean,
    canGoNext: boolean,
}

export function getPositionAtMove(startFen: string, moves: string[], index: number): string {
    const game = new Chess(startFen);

    for (let i = 0; i <= index && i < moves.length; i++) {
        game.move(moves[i]);
    }

    return game.fen();
}

export default function MoveNavigation({onFirst, onPrevious, onNext, onLast, canGoPrevious, canGoNext}: MoveNavigationProps) {
    return (
        <div>
            <button onClick={onFirst} disabled={!canGoPrevious}>First</button>
            <button onClick={onPrevious} disabled={!canGoPrevious}>Previous</button>
            <button onClick={onNext} disabled={!canGoNext}>Next</button>
            <button onClick={onLast} disabled={!canGoNext}>Last</button>
        </div>
    )
}