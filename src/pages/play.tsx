import PlayChessboard from '../components/chessboard';
import { Button } from '../components/button';
import { useEngineGame, type Phase} from '../features/game/useEngineGame';

const START_FEN = "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1";

function statusMessage(phase: Phase, thinking: boolean): string {
    if (phase.status === "idle") return "Press Play to start";
    if (phase.status === "playing") return thinking ? "Stockfish is thinking ..." : "Your turn!";
    const {winner, reason} = phase.result;
    return winner ? `${winner} wins by ${reason}.` : `Draw (${reason}).`;
}

export default function PlayPage() {
    const {fen, phase, thinking, start, resign, onPlayerMove} = useEngineGame(START_FEN, 1);

    return (
        <div>
            <PlayChessboard fen={fen} onMove={onPlayerMove} />
            <p>{statusMessage(phase, thinking)}</p>
            {phase.status === "idle" && <Button variant="play" onClick={start}>Play</Button>}
            {phase.status === "playing" && <Button variant="resign" onClick={resign}>Resign</Button>}
            {phase.status === "over" && <Button variant="replay" onClick={start}>Play again</Button>}
        </div>
    )
}