import { useState } from "react";
import { Button } from "./button";
import { MoveList } from "./moveList";
import  EloSlider  from '../components/eloSlider'; 

export type GameMode = "computer" | "online";
export type GamePhase = "idle" | "playing" | "over";
export type TimeControl = "none" | "3+2" | "10+5";
export type EndgameType = "random" | "rooks" | "pawns" | "bishops" | "knights";

interface GameSidebarProps {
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
                ></button>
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

export function GameSidebar({mode, phase, moves, currentMoveIndex, status, onStart, onResign, onRematch, onDraw, onSelectMove}: GameSidebarProps) {
    const [elo, setElo] = useState(1800);
    const [timeControl, setTimeControl] = useState<TimeControl>("none");
    const [endgame, setEndgame] = useState<EndgameType>("random");

    function handleStart() {
        onStart({elo, timeControl, endgame});
    }

    return (
        <aside className="flex h-[650px] w-full max-w-[360px] flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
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
                        <div className="min-h-0 max-h-[400px] overflow-y-auto">
                            <MoveList moves={moves} currentIndex={currentMoveIndex} onSelect={onSelectMove}/>
                        </div>
                    </SidebarSection>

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

                    <div className="mt-auto flex flex-col gap-2">
                        <a href="https://lichess.org/analysis" target="_blank" rel="noreferrer" className="rounded-lg bg-gra800 px-4 py-3 text-center hover:bg-gray-700">
                            Analysis Board
                        </a>
                        <Button variant="play" onClick={onRematch}>Rematch</Button>
                        <Button variant="secondary" onClick={handleStart}>New Game</Button>
                    </div>
                </>
            )}
        </aside>
    )
}


// =======================================================================
/*
interface GameSidebarProp {
    moves: string[],
    currentMoveIndex: number,
    status: string,
    phase: "idle" | "playing" | "over", // defines the kind of sidebar shown
    onStart: () => void,
    onResign: () => void,
    onSelectMove: (index: number) => void,
}


// InGame sidebar
export function GameSidebar({moves, currentMoveIndex, status, phase, onStart, onResign, onSelectMove}: GameSidebarProp) {
    return (
        <aside className="flex h-full flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
            <div className="rounded-lg bg-gray-800 p-3">
                <p className="text-sm text-gray-400">Game status</p>
                <p className="font-semibold">{status}</p>
            </div>

            <div className="bg-gray-800 p-3 rounded-lg">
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

interface IdleGameSidebarProps {
    isConnected: boolean, // has the player created an account
}

export function IdleGameSidebar({isConnected}: IdleGameSidebarProps) {
    return (
        <aside className="flex h-full flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
            <button disabled={!isConnected} className="bg-gray-800">Play Online</button>
            <button className="bg-gray-800">Play Computer</button>
        </aside>
    )
}

interface IdleGameSidebarOnlineProps {
    onStart: () => void,
}

// sidebar when play online is clicked
export function IdleGameSidebarOnline({onStart}: IdleGameSidebarOnlineProps) {
    return (
        <aside className="flex h-full flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
            <h3>TimeStamp</h3>
            <div>
                <button>3:00+2</button>
                <button>10:00+5</button>
            </div>
            <h3>Endgames</h3>
            <div>
                <label htmlFor="endgames">Choose an endgame:</label>
                <select name="endgame" id="endgame">
                    <option value="random">random</option>
                    <option value="rooks">rooks</option>
                    <option value="pawns">pawns</option>
                    <option value="bishops">bishops</option>
                    <option value="knights">knights</option>
                </select>
            </div>
            <button onClick={onStart}>Start Game</button>
        </aside>
    )
}

interface InGameSidebarOnlineProps {
    moves: string[],
    currentMoveIndex: number,
    status: string,
    phase: "idle" | "playing" | "over", // defines the kind of sidebar shown
    onResign: () => void,
    onSelectMove: (index: number) => void,
}

// have a nice icon for draw button + implement the function (does it needs socket io stuff?)
// have a "searching for opponent"
export function InGameSidebarOnline({moves, currentMoveIndex, phase, onResign, onSelectMove}: InGameSidebarOnlineProps) {
    return (
        <aside className="flex h-full flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
            <div className="rounded-lg bg-gray-800 p-3">
            </div>

            <div className="bg-gray-800 p-3 rounded-lg">
                <h2 className="font-semibold mb-3"> Move History</h2>
                <MoveList moves={moves} currentIndex={currentMoveIndex} onSelect={onSelectMove}/>
            </div>

            <div className="flex flex-col gap-2">
                {phase === "playing" && <ResignButton onResign={onResign}/>}
                <button>Draw</button>
            </div>
        </aside>
    )
}

interface GameOverSidebarOnline {
    moves: string[],
    currentMoveIndex: number,
    status: string,
    onStart: () => void, // start a new game
    onRematch: () => void, // ask for a rematch
    onSelectMove: () => void,
}

// set the full game into lichess analysis
export function GameOverSidebarOnline({moves, currentMoveIndex, status, onStart, onRematch, onSelectMove}: GameOverSidebarOnline) {
    return (
        <aside className="flex h-full flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
            <p>{status}</p>
            <div className="bg-gray-800 p-3 rounded-lg">
                <MoveList moves={moves} currentIndex={currentMoveIndex} onSelect={onSelectMove}/>
            </div>
            <div className="flex flex-col gap-2">
                <a href="https://lichess.org/analysis">Analysis Board</a>
                <button onClick={onRematch}>Rematch</button>
                <button onClick={onStart}>New Game</button>
            </div>
        </aside>
    )
}

interface IdleGameSidebarComputerProps {
    onStart: () => void,
}

export function IdleGameSidebarComputer({ onStart }: IdleGameSidebarComputerProps) {
    const [elo, setElo] = useState(1800);
    return (
        <aside className="flex h-full flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
            <h3>TimeStamp</h3>
            <div>
                <button>No Time</button>
                <button>3:00+2</button>
                <button>10:00+5</button>
            </div>
            <h3>Endgames</h3>
            <div>
                <label htmlFor="endgames">Choose an endgame:</label>
                <select name="endgame" id="endgame">
                    <option value="random">random</option>
                    <option value="rooks">rooks</option>
                    <option value="pawns">pawns</option>
                    <option value="bishops">bishops</option>
                    <option value="knights">knights</option>
                </select>
            </div>
            <div>
                <EloSlider elo={elo} onChange={setElo}></EloSlider>
            </div>
            <button onClick={onStart}>Start Game</button>
        </aside>
    )
}

interface InGameSidebarComputerProps {
    moves: string[],
    currentMoveIndex: number,
    onResign: () => void,
    onSelectMove: (index: number) => void,
}

export function InGameSidebarComputer({ moves, currentMoveIndex, onResign, onSelectMove}: InGameSidebarComputerProps) {
    return (
        <aside className="flex h-full flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
            <div className="rounded-lg bg-gray-800 p-3">
            </div>

            <div className="bg-gray-800 p-3 rounded-lg">
                <MoveList moves={moves} currentIndex={currentMoveIndex} onSelect={onSelectMove}/>
            </div>

            <div className="flex flex-col gap-2">
                <ResignButton onResign={onResign}/>
                <button>Draw</button>
            </div>
        </aside>
    )
}

interface GameOverSidebarComputerProps {
    moves: string[],
    currentMoveIndex: number,
    status: string,
    onStart: () => void, // start a new game
    onRematch: () => void, // ask for a rematch
    onSelectMove: () => void,
}

export function GameOverSidebarComputer({moves, currentMoveIndex, status, onStart, onRematch, onSelectMove}: GameOverSidebarComputerProps) {
    return (
        <aside className="flex h-full flex-col gap-4 rounded-xl bg-gray-900 p-4 text-white">
            <p>{status}</p>
            <div className="bg-gray-800 p-3 rounded-lg">
                <MoveList moves={moves} currentIndex={currentMoveIndex} onSelect={onSelectMove}/>
            </div>
            <div className="flex flex-col gap-2">
                <a href="https://lichess.org/analysis">Analysis Board</a>
                <button onClick={onRematch}>Rematch</button>
                <button onClick={onStart}>New Game</button>
            </div>
        </aside>
    )
}
    */