import { type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import {Chessboard} from 'react-chessboard';
import './components.css';

interface PlayChessboardProps {
    fen: string;
    canMove: boolean,
    selected: string | null,
    legalTargets: string[],
    onMove: (from: string, to: string | null) => boolean;
    onSquareClick: (square: string) => void,
    onPiecePress: (square: string) => void,
}

const FILES = "abcdefgh";

export default function PlayChessboard({fen, canMove, selected, legalTargets, onMove, onSquareClick, onPiecePress}: PlayChessboardProps) {

    const squareStyles: Record<string, CSSProperties> = {};
    if (selected) {
        squareStyles[selected] = {backgroundColor: "rgba(255, 215, 0, 0.45)"};
    }
    for (const square of legalTargets) {
        squareStyles[square] = {background: "radial-gradient(circle, rgba(0, 0, 0, 0.25) 22%, transparent 24%)",}
    }

    /**
     * 
     * @param e - clicked element (chessboard in this case)
     * @returns - clicked square
     */
    function squareFromPointer(e: ReactPointerEvent<HTMLElement>): string | null {
        const rect = e.currentTarget.getBoundingClientRect();
        const size = rect.width / 8;
        const file = Math.floor((e.clientX - rect.left) / size);
        const rank = 7 - Math.floor((e.clientY - rect.top) / size);
        if (file < 0 || file > 7 || rank < 0 || rank > 7) return null;
        return `${FILES[file]}${rank + 1}`;
    }

    return (
        <div className="chessboard-container" onPointerDown={(e) => {
            if (e.button !== 0) return;
            const square = squareFromPointer(e);
            if (square) onPiecePress(square);
        }}>
            <Chessboard
                options={{
                id: "play-chessboard",
                position: fen,
                allowDragging: canMove,
                squareStyles,
                onPieceDrop: ({ sourceSquare, targetSquare }) => onMove(sourceSquare, targetSquare),
                onSquareClick: ({ square }) => onSquareClick(square),
            }}/>
        </div>
    );
}