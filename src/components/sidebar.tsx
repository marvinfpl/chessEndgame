import { useState } from "react";
import { Button } from "./button";
import { MoveList } from "./moveList";

interface GameSidebarProp {
    moves: string[],
    currentMoveIndex: number,
    status: string,
    phase: "idle" | "playing" | "over",
    onStart: () => void,
    onResign: () => void,
    onSelectMove: (index: number) => void,
}


function ResignButton({ onResign }: { onResign: () => void}) {
    const [confirming, setConfirming] = useState(false);
    return (
        <Button 
        variant={confirming ? "clickedResign" : "resign"}
        onClick={() => confirming ? onResign() : setConfirming(true)}
        onBlur={() => setConfirming(false)}
        >
            {confirming ? "Confirm resign" : "Resign"}
        </Button>
    )
}

export function GameSidebar({moves, currentMoveIndex, status, phase, onStart, onResign, onSelectMove}: GameSidebarProp) {
    return (
        <aside className="flex h-full flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
            <div className="rounded-lg bg-gray-800 p-3">
                <p className="text-sm text-gray-400">Game status</p>
                <p className="font-semibold">{status}</p>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto bg-gray-800 p-3 rounded-lg">
                <h2 className="font-semibold mb-3"> Move History</h2>
                <MoveList moves={moves} currentIndex={currentMoveIndex} onSelect={onSelectMove}/>
            </div>

            <div className="flex flex-col gap-2">
                {phase === "idle" && <Button variant="play" onClick={onStart}>Play</Button>}
                {phase === "playing" && <ResignButton onResign={onResign}/>}
                {phase === "over" && <Button variant="replay" onClick={onStart}>Play again</Button>}
            </div>
        </aside>
    )
}