import { useState } from "react";
import { Button } from "./button";
import { MoveList } from "./moveList";

interface GameSidebarProp {
    moves: string[],
    status: string,
    onStart: () => void,
    onResign: () => void,
    onReplay: () => void,
    phase: "idle" | "playing" | "over"
}


export function GameSidebar({moves, status, onStart, onResign, onReplay, phase}: GameSidebarProp) {
    const [confirmResign, setConfirmResign] = useState(false);

    function handleResign() {
        if (!confirmResign) {
            setConfirmResign(true);
        } else {
            onResign();
            setConfirmResign(false);
        }
    }
    return (
        <aside className="flex flex-col gap-4 h-full bg-gray-900 text-white p-4 rounded-xl">

            {/* Status */}
            <div className="bg-gray-800 p-3 rounded-lg">
                <p className="text-sm text-gray-400">Game status</p>
                <p className="font-semibold">{status}</p>
            </div>

            {/* Move list */}
            <div className="flex-1 min-h-0 overflow-y-auto bg-gray-800 p-3 rounded-lg">
                <h2 className="font-semibold mb-3"> Move History</h2>
                <MoveList moves={moves}/>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-2">
                {phase === "idle" && <Button variant="play" onClick={onStart}>Play</Button>}
                {phase === "playing" && <Button variant={confirmResign ? "clickedResign" : "resign"} onClick={handleResign} onBlur={() => setConfirmResign(false)}>{confirmResign ? "Confirm Resign" : "Resign" }</Button>}
                {phase === "over" && <Button variant="replay" onClick={onReplay}>Play again</Button>}
            </div>
        </aside>
    )
}