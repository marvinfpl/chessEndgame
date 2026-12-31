import { Chess } from "chess.js";
import { ChevronRight, ChevronLeft, ChevronFirst, ChevronLast} from 'lucide-react';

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
        <div className="flex items-center justify-center gap-2">
            <nav aria-label="Move navigation" className="flex gap-2">
                <button type="button" onClick={onFirst} disabled={!canGoPrevious} aria-label="First move" aria-keyshortcuts="Home" title="First move" className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-800 text-white transition-colors hover:bg-blue-600 active:scale-95 disabled:cursor-not-allowed disabled:apocity-30"><ChevronFirst></ChevronFirst></button>
                <button type="button" onClick={onPrevious} disabled={!canGoPrevious} aria-label="Previous move" aria-keyshortcuts="ArrowLeft" title="Previous move" className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-800 text-white transition-colors hover:bg-blue-600 active:scale-95 disabled:cursor-not-allowed disabled:apocity-30"><ChevronLeft></ChevronLeft></button>
                <button type="button" onClick={onNext} disabled={!canGoNext} aria-label="Next move" aria-keyshortcuts="ArrowRight" title="Next move" className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-800 text-white transition-colors hover:bg-blue-600 active:scale-95 disabled:cursor-not-allowed disabled:apocity-30"><ChevronRight></ChevronRight></button>
                <button type="button" onClick={onLast} disabled={!canGoNext} aria-label="Last move" aria-keyshortcuts="End" title="Last move" className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-800 text-white transition-colors hover:bg-blue-600 active:scale-95 disabled:cursor-not-allowed disabled:apocity-30"><ChevronLast></ChevronLast></button>
            </nav>
        </div>
    )
}