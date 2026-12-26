import PlayChessboard from '../components/chessboard';
import { useEngineGame, type Phase} from '../features/game/useEngineGame';
import { GameSidebar } from '../components/sidebar';
import { useState } from 'react';


const START_FEN = "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1";

function statusMessage(phase: Phase, thinking: boolean): string {
    if (phase.status === "idle") return "Press Play to start";
    if (phase.status === "playing") return thinking ? "Stockfish is thinking ..." : "Your turn!";
    const {winner, reason} = phase.result;
    return winner ? `${winner} wins by ${reason}.` : `Draw (${reason}).`;
}

export default function PlayPage() {
    const {fen, phase, thinking, canMove, selected, legalTargets, moves, start, resign, onPlayerMove, onSquareClick, onPiecePress} = useEngineGame(START_FEN, 1);
    const status = statusMessage(phase, thinking);
 
    return (
        <main className="max-w-7xl max-auto p-4">
            <div className='grid grid-cols-3 gap-6 items-start'>
                {/* Chessboard */}
                <div className='col-span-2 min-w-0'>
                    <PlayChessboard fen={fen} canMove={canMove} selected={selected} legalTargets={legalTargets} onMove={onPlayerMove} onSquareClick={onSquareClick} onPiecePress={onPiecePress}/>
                </div>

                {/* Sidebar */}
                <div className='col-span-1 min-w-0'>
                    <GameSidebar moves={moves} status={status} phase={phase.status} onStart={start} onResign={resign} onReplay={start}></GameSidebar>
                </div>
            </div>
        </main>
    )
}