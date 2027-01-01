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
    const buttonClass = `
        flex h-10 w-10 shrink-0 items-center justify-center
        rounded-lg bg-gray-800 text-white
        transition-colors hover:bg-blue-600 active:scale-95
        disabled:cursor-not-allowed disabled:opacity-30
    `;
    return (
            <nav aria-label="Move navigation" className="flex w-full min-w-0 items-center justify-content gap-2">
                <button type="button" onClick={onFirst} disabled={!canGoPrevious} aria-label="First move" aria-keyshortcuts="Home" title="First move" className={buttonClass}><ChevronFirst size={20}></ChevronFirst></button>
                <button type="button" onClick={onPrevious} disabled={!canGoPrevious} aria-label="Previous move" aria-keyshortcuts="ArrowLeft" title="Previous move" className={buttonClass}><ChevronLeft size={20}></ChevronLeft></button>
                <button type="button" onClick={onNext} disabled={!canGoNext} aria-label="Next move" aria-keyshortcuts="ArrowRight" title="Next move" className={buttonClass}><ChevronRight size={20}></ChevronRight></button>
                <button type="button" onClick={onLast} disabled={!canGoNext} aria-label="Last move" aria-keyshortcuts="End" title="Last move" className={buttonClass}><ChevronLast size={20}></ChevronLast></button>
            </nav>
    )
}