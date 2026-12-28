import {useRef, useState, useEffect} from 'react';
import {Chess, type Square, type Move} from 'chess.js';
import {useStockfish} from '../engine/useStockfish';
import { getGameResult } from './gameResult';
import {parseUciMove} from './uci';
import { saveGame, loadGame, clearGame} from './saveGame';
import {type Phase, type PlayedMove, type Color, type GameResult} from "./types";
import { getPositionAtMove } from '../../components/moveNavigation';

const PLAYER: Color = "white";
const ENGINE: Color = "black";
const turnOf = (color: Color) => (color === 'white' ? 'w' : 'b');
const SAVE_KEY = "chessendgame:current-game";

const toPlayedMove = (m: Move): PlayedMove => ({san: m.san, from: m.from, to: m.to, fen: m.after});

function restore(startFen: string) {
    const game = new Chess(startFen);
    const saved = loadGame(SAVE_KEY);
    if (!saved || saved.startFen || saved.phase.status !== "playing") {
        return {game, history: [] as PlayedMove[], phase: {status: "idle"} as Phase}
    }
    try {
        for (const san of saved.moves) game.move(san);
    } catch {
        return {game: new Chess(startFen), history: [] as PlayedMove[], phase: {status: "idle"} as Phase};
    }
    return {game, history: game.history({verbose: true}).map(toPlayedMove), phase: saved.phase};
}

export function useEngineGame(startFen: string, elo: number) {
    const engine = useStockfish(elo);
    const [restored] = useState(() => restore(startFen));
    const { game } = restored;
    const [history, setHistory] = useState<PlayedMove[]>(restored.history);
    const [phase, setPhase] = useState<Phase>(restored.phase);
    const [thinking, setThinking] = useState(false);
    const [selected, setSelected] = useState<Square | null>(null);
    const [viewIndex, setViewIndex] = useState<number | null>(null);
    const session = useRef(0); // change each new game

    const liveFen = history.length ? history[history.length - 1].fen : startFen;
    const isLive = viewIndex === null;
    const currentMoveIndex = viewIndex ?? history.length - 1;
    const displayedFen = isLive ? liveFen : viewIndex === -1 ? startFen : history[viewIndex].fen;
    const canMove = phase.status === "playing" && !thinking && isLive && game.turn() === turnOf(PLAYER);
   const legalTargets: Square[] = selected && canMove ? game.moves({square: selected, verbose: true}).map((m) => m.to) : [];

    useEffect(() => {
        if (phase.status !== "playing") {
            saveGame(SAVE_KEY, {version:1, startFen, moves: history.map((m) => m.san), phase});
        } else {
            clearGame(SAVE_KEY);
        }
    }, [history, phase, startFen]);

    useEffect(() => {
        if (restored.phase.status === "playing" && game.turn() === turnOf(ENGINE)) {
            void playEngineMove();
        }
    }, []);

    function applyMove(move: {from: string, to: string; promotion?: string}) {
        const played = game.move(move);
        setHistory((h) => [...h, toPlayedMove(played)]);
    }

    function finish(result: GameResult) {
        session.current += 1;
        setThinking(false);
        setSelected(null);
        setPhase({status: "over", result});
    }

    function start() {
        session.current += 1;
        game.load(startFen);
        setHistory([]);
        setViewIndex(null);
        setSelected(null);
        setThinking(false);
        setPhase({status: 'playing'});
    }

    function resign() {
        finish({ winner: ENGINE, reason: "resignation"});
    }

    async function playEngineMove() {
        const current = session.current;
        setThinking(true);
        try {
            const uci = await engine.current?.getBestMove(game.fen());
            if (current !== session.current || !uci) return;
            applyMove(parseUciMove(uci));
            const result = getGameResult(game);
            if (result) finish(result);
        } catch (error) {
            console.error("Stockfish error", error);
        } finally {
            if (current === session.current) setThinking(false);
        }
    }

    /** return true if the player's move is accepted */
    function onPlayerMove(from: string, to: string | null): boolean {
        setSelected(null);
        if (!to || !canMove) return false;
        try {
            applyMove({from, to, promotion: "q"});
        } catch {
            return false; // illegal move
        }
        const result = getGameResult(game);
        if (result) finish(result);
        else void playEngineMove();
        return true;
    }

    function onSquareClick(square: string) {
        if (!canMove) {
            setSelected(null);
            return;
        }
        const clicked = square as Square;

        // second click
        if (selected && legalTargets.includes(clicked)) {
            onPlayerMove(selected, clicked);
            return;
        }

        // first click
        const piece = game.get(clicked);
        setSelected(piece && piece.color === turnOf(PLAYER) ? clicked : null);
    }

    /**
     * 
     * @param square - clicked square
     * @returns - alphanumeric notation of clicked square
     */
    function onPiecePress(square: string) {
        if (!canMove) return;
        const from = square as Square;
        const piece = game.get(from);
        if (piece && piece.color === turnOf(PLAYER)) setSelected(from);
    }

    function goToMove(index: number) {
        const last = history.length - 1;
        const clamped = Math.max(-1, Math.min(index, last));
        setSelected(null);
        setViewIndex(clamped === last ? null : clamped);
    }

    return {
        displayedFen, currentMoveIndex, phase, thinking, canMove, selected, legalTargets,
        moves: history.map((m) => m.san),
        start, resign, onPlayerMove, onSquareClick, onPiecePress, goToMove,
        previousMove: () => goToMove(currentMoveIndex - 1),
        nextMove: () => goToMove(currentMoveIndex + 1),
        firstMove: () => goToMove(-1),
        lastMove: () => goToMove(history.length - 1),
    }
};