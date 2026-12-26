import PlayChessboard from '../components/chessboard';
import { Button } from '../components/button';
import { useEngineGame, type Phase} from '../features/game/useEngineGame';
import {MoveList} from '../components/moveList';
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
    const [clickedResign, setClickedResign] = useState(false);

    function handleResign() {
        if (!clickedResign) {
            setClickedResign(true);
        } else {
            resign();
            setClickedResign(false);
        }
    }
 
    return (
        <div>
            <div className="chessboard-container">
                <PlayChessboard fen={fen} canMove={canMove} selected={selected} legalTargets={legalTargets} onMove={onPlayerMove} onSquareClick={onSquareClick} onPiecePress={onPiecePress}/>
            </div>
            <div className="movelist">
                <MoveList moves={moves}></MoveList>
            </div>

            <div>
                <p>{statusMessage(phase, thinking)}</p>
                <div>
                    {phase.status === "idle" && <Button variant="play" onClick={start}>Play</Button>}
                    {phase.status === "playing" && (<Button variant={clickedResign ? "clickedResign" : "resign"} onClick={handleResign} onBlur={() => setClickedResign(false)}>{clickedResign ? "Confirm Resign" : "Resign"}</Button>)}
                    {phase.status === "over" && <Button variant="replay" onClick={() => {setClickedResign(false); start()}}>Play again</Button>}
                </div>
            </div>
        </div> 
    )
}