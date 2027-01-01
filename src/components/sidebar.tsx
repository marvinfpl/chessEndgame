import { useState } from "react";
import { Button } from "./button";
import { MoveList } from "./moveList";
import  EloSlider  from '../components/eloSlider'; 
import MoveNavigation from "./moveNavigation";
import { Chess } from "chess.js";

export type GameMode = "computer" | "online";
export type GamePhase = "idle" | "playing" | "over";
export type TimeControl = "none" | "3+2" | "10+5";
export type EndgameType = "random" | "rooks" | "pawns" | "bishops" | "knights";

interface GameSidebarProps {
    startFen: string,
    mode: GameMode,
    phase: GamePhase,

    moves: string[],
    currentMoveIndex: number,
    status: string,

    onStart: (settings: {elo: number, timeControl: TimeControl, endgame: EndgameType}) => void,
    onResign: () => void,
    onRematch: () => void,
    onDraw: () => void,
    onSelectMove: (index: number) => void,
    onFirst: () => void,
    onLast: () => void,
    onPrevious: () => void,
    onNext: () => void,
}

function SidebarSection({title, children}: {title: string, children: React.ReactNode}) {
    return (
        <section className="rounded-lg bg-gray-800 p-3">
            <h3 className="mb-3 text-sm font-semibold text-gray-400">
                {title}
            </h3>
            {children}
        </section>
    )
}

function ResignButton({ onResign }: { onResign: () => void}) {
    const [confirming, setConfirming] = useState(false);

    function handleClick() {
        if (confirming) {
            onResign();
            setConfirming(false);
        } else {
            setConfirming(true);
        }
    }

    return (
        <Button 
        variant={confirming ? "clickedResign" : "resign"}
        onClick={handleClick}
        onBlur={() => setConfirming(false)}
        >
            {confirming ? "Confirm resign" : "Resign"}
        </Button>
    )
}

function TimeControlSelector({value, onChange}: {value: TimeControl, onChange: (value: TimeControl) => void}) {
    const options: {label: string, value: TimeControl}[] = [
        {label: "No time", value: "none"},
        {label: "3:00+2", value: "3+2"},
        {label: "10:00+5", value: "10+5"},
    ];

    return (
        <div className="grid grid-cols-3 gap-2">
            {options.map((option) => (
                <button key={option.value} type="button" onClick={() => onChange(option.value)} 
                className={`rounded-lg px-2 py-2 text-sm transition-colors ${value === option.value ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
                >{option.label}</button>
            ))}
        </div>
    );
}

function EndgameSelector({value, onChange}: {value: EndgameType, onChange: (value: EndgameType) => void}) {
    return (
        <select value={value} onChange={(e) => onChange(e.target.value as EndgameType)} className="w-full rounded-lg bg-gray-700 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-blue-500">
            <option value="random">Random</option>
            <option value="rooks">Rooks</option>
            <option value="pawns">Pawns</option>
            <option value="bishops">Bishops</option>
            <option value="knights">Knights</option>
        </select>
    )
}


export function GameSidebar({startFen, mode, phase, moves, currentMoveIndex, status, onStart, onResign, onRematch, onDraw, onSelectMove, onFirst, onLast, onPrevious, onNext}: GameSidebarProps) {
    const [elo, setElo] = useState(1800);
    const [timeControl, setTimeControl] = useState<TimeControl>("none");
    const [endgame, setEndgame] = useState<EndgameType>("random");

    function handleStart() {
        onStart({elo, timeControl, endgame});
    }

    function getLichessAnalysisUrl(startFen: string, moves: string[]): string {
        const game = new Chess(startFen);
        for (const move of moves) {
            game.move(move);
        }

        if (startFen !== new Chess().fen()) {
            game.header(
                "SetUp", "1", "FEN", startFen
            );
        }
        const pgn = game.pgn();
        return `https://lichess.org/analysis/pgn/${encodeURIComponent(pgn)}`
    }

    return (
        <aside className="flex h-[650px] w-full min-w-0 max-w-[360px] flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white overflow-hidden">
            {/* IDLE */}
            {phase === "idle" && (
                <>
                    <SidebarSection title="Time Control">
                        <TimeControlSelector value={timeControl} onChange={setTimeControl}/>
                    </SidebarSection>

                    <SidebarSection title="Endgames">
                        <EndgameSelector value={endgame} onChange={setEndgame}/>
                    </SidebarSection>

                    {mode === "computer" && (
                        <SidebarSection title="Engine Strength">
                            <EloSlider elo={elo} onChange={setElo}/>
                        </SidebarSection>
                    )}

                    <div className="mt-auto">
                        <Button variant="play" onClick={handleStart}>Play</Button>
                    </div>
                </>
            )}

            {/* PLAYING */}
            {phase === "playing" && (
                <>
                    <SidebarSection title="Game Status">
                        <p className="font-semibold">{status}</p>
                    </SidebarSection>

                    <SidebarSection title="Move History">
                        <div className="max-h-[300px] overflow-y-auto">
                            <MoveList moves={moves} currentIndex={currentMoveIndex} onSelect={onSelectMove}/>
                        </div>
                    </SidebarSection>

                    <div className="w-full max-w-full min-w-0 overflow-hidden">
                        <MoveNavigation onFirst={onFirst} onPrevious={onPrevious} onNext={onNext} onLast={onLast} canGoPrevious={currentMoveIndex>=0} canGoNext={currentMoveIndex < moves.length-1}/>
                    </div>

                    <div className="mt-auto flex flex-col gap-2">
                        <ResignButton onResign={onResign}/>
                        {mode === "online" && (
                            <Button variant="secondary" onClick={onDraw}>Draw</Button>
                        )}
                    </div>
                </>
            )}

            {/* GAME OVER */}
            {phase === "over" && (
                <>
                    <SidebarSection title="Game Result">
                        <p className="font-semibold">{status}</p>
                    </SidebarSection>

                    <SidebarSection title="Move History">
                        <div className="min-h-0 max-h-[400px] overflow-y-auto">
                            <MoveList moves={moves} currentIndex={currentMoveIndex} onSelect={onSelectMove}/>
                        </div>
                    </SidebarSection>

                    <div className="w-full max-w-full min-w-0 overflow-hidden">
                        <MoveNavigation onFirst={onFirst} onPrevious={onPrevious} onNext={onNext} onLast={onLast} canGoPrevious={currentMoveIndex>=0} canGoNext={currentMoveIndex < moves.length-1}/>
                    </div>

                    <div className="mt-auto flex flex-row gap-2">
                        <a href={getLichessAnalysisUrl(startFen, moves)} target="_blank" rel="noreferrer" className="rounded-lg bg-gray-800 px-4 py-3 text-center hover:bg-gray-700">
                            Analysis Board
                        </a>
                        <div className="rounded-lg bg-gray-800 px-4 py-3 text-center hover:bg-gray-700"><Button variant="play" onClick={onRematch} >Rematch</Button></div>
                        <div className="rounded-lg bg-gray-800 px-4 py-3 text-center hover:bg-gray-700"><Button variant="secondary" onClick={handleStart}>New Game</Button></div>
                    </div>
                </>
            )}
        </aside>
    )
}