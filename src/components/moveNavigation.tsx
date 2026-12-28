import { Chess } from "chess.js";

interface useMoveKeyboardNavigationProps {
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

export default function MoveNavigation({onFirst, onPrevious, onNext, onLast, canGoPrevious, canGoNext}: useMoveKeyboardNavigationProps) {
    return (
        <nav aria-label="Move navigation" className="flex gap-2">
            <button type="button" onClick={onFirst} disabled={!canGoPrevious} aria-label="First move" aria-keyshortcuts="Home" title="First move">First</button>
            <button type="button" onClick={onPrevious} disabled={!canGoPrevious} aria-label="Previous move" aria-keyshortcuts="ArrowLeft" title="Previous move">Previous</button>
            <button type="button" onClick={onNext} disabled={!canGoNext} aria-label="Next move" aria-keyshortcuts="ArrowRight" title="Next move">Next</button>
            <button type="button" onClick={onLast} disabled={!canGoNext} aria-label="Last move" aria-keyshortcuts="End" title="Last move">Last</button>
        </nav>
    )
}