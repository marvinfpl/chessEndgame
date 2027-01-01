import { useState } from 'react';
import PlayChessboard from '../components/chessboard';
import { useEngineGame } from '../features/game/useEngineGame';
import { GameSidebar } from '../components/sidebar';
import EloSlider from '../components/eloSlider';
import  MoveNavigation  from '../components/moveNavigation';
import  { type Phase, type GameResult } from '../features/game/types'
import { keyboardNavigation } from '../features/game/useMoveKeyboardNavigation';

const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" //"4k3/8/4K3/4P3/8/8/8/8 w - - 0 1";

const REASON_LABELS: Record<GameResult["reason"], string> = {
    checkmate: "checkmate",
    resignation: "resignation",
    stalemate: "stalemate",
    threefold_repetition: "threefold repetition",
    fifty_move_rule: "the fifty-move rule",
    insufficient_material: "insufficient material",
    draw: "draw",
}

function statusMessage(phase: Phase, thinking: boolean): string {
    if (phase.status === "idle") return "Press Play to start";
    if (phase.status === "playing") return thinking ? "Stockfish is thinking ..." : "Your turn!";
    const {winner, reason} = phase.result;
    const label = REASON_LABELS[reason];
    return winner ? `${winner} wins by ${label}.` : `Draw (${label}).`;
}

export default function PlayPage() {
    const [elo, setElo] = useState(1800);
    const {displayedFen, currentMoveIndex, phase, thinking, canMove, selected, legalTargets, moves, start, resign, onPlayerMove, onSquareClick, onPiecePress, goToMove, previousMove, nextMove, firstMove, lastMove} = useEngineGame(START_FEN, elo);
    const status = statusMessage(phase, thinking);

    keyboardNavigation({
        onFirst: firstMove,
        onPrevious: previousMove,
        onNext: nextMove,
        onLast: lastMove,
    })
 
    return (
        <main className="max-w-7xl mx-auto p-4">
            <h1 className='mb-4 text-xl font-semibold'>Chess EndGame</h1>
            <div className="mb-6 max-w-md">
                <EloSlider elo={elo} onChange={setElo} />
            </div>
            <div className='grid grid-cols-1 gap-6 items-start lg:grid-cols-[minmax(0,1fr)_22rem]'>
                <div className='mx-auto w-full max-w-[640px] min-w-0 space-y-3'>
                    <PlayChessboard fen={displayedFen} canMove={canMove} selected={selected} legalTargets={legalTargets} onMove={onPlayerMove} onSquareClick={onSquareClick} onPiecePress={onPiecePress}/>
                    <MoveNavigation onFirst={firstMove} onPrevious={previousMove} onNext={nextMove} onLast={lastMove} canGoPrevious={currentMoveIndex>=0} canGoNext={currentMoveIndex < moves.length-1}/>
                </div>
                <div className='min-w-0 lg:sticky lg:top-4'>
                    <GameSidebar mode="computer" phase={phase.status} moves={moves} currentMoveIndex={currentMoveIndex} status={status} onStart={start} onResign={resign} onRematch={() => console.log("asks for a rematch")} onDraw={() => console.log("offers draw")} onSelectMove={goToMove}></GameSidebar>
                </div>
            </div>
        </main>
    )
}