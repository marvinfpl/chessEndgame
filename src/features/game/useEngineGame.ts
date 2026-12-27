import {useRef, useState, useEffect} from 'react';
import {Chess, type Square} from 'chess.js';
import {useStockfish} from '../engine/useStockfish';
import { getGameResult } from './gameResult';
import {parseUciMove} from './uci';
import { saveGame, loadGame} from './saveGame';
import {type Color, type GameResult} from "./types";
import { getPositionAtMove } from '../../components/moveNavigation';

export type Phase = 
    | {status: 'idle'}
    | {status: 'playing'}
    | {status: 'over', result: GameResult}

const PLAYER: Color = "white";
const ENGINE: Color = "black";
const turnOf = (color: Color) => (color === 'white' ? 'w' : 'b');

export function useEngineGame(startFen: string, skillLevel: number) {
    const id = "test"; // generate random keys for each game
    const [initialSavedGame] = useState(() => loadGame(id));
    const engine = useStockfish(skillLevel);
    const [game] = useState(() => new Chess(initialSavedGame?.fen ?? startFen));
    const [fen, setFen] = useState(game.fen());
    const [phase, setPhase] = useState<Phase>(initialSavedGame?.phase ?? {status: "idle"});
    const [thinking, setThinking] = useState(false);
    const [selected, setSelected] = useState<Square | null>(null);
    const [moves, setMoves] = useState(initialSavedGame?.moves ?? []);
    const [currentMoveIndex, setCurrentMoveIndex] = useState(-1);
    const session = useRef(0); // change each new game

    const canMove = phase.status === "playing" && !thinking && game.turn() === turnOf(PLAYER);
    const legalTargets: Square[] = selected ? game.moves({square: selected, verbose: true}).map((m) => m.to) : [];
    const displayedFen = getPositionAtMove(startFen, moves, currentMoveIndex);

    useEffect(() => {
        if (phase.status !== "playing") return;
        saveGame({
            id,
            fen,
            moves,
            phase,
        });
    }, [fen, moves, phase]);

    useEffect(() => {
        if (initialSavedGame?.phase.status === "playing" && game.turn() === turnOf(ENGINE)) {
            void playEngineMove();
        }
    }, []);

    function finish(result: GameResult) {
        session.current += 1;
        setThinking(false);
        setPhase({status: "over", result});
    }

    function start() {
        session.current += 1;
        game.load(startFen);
        setFen(game.fen());
        setThinking(false);
        setPhase({status: 'playing'});
        setMoves([]);
        setSelected(null);
    }

    function resign() {
        finish({ winner: ENGINE, reason: "resign"});
    }

    async function playEngineMove() {
        const current = session.current;
        setThinking(true);
        try {
            const uci = await engine.current?.getBestMove(game.fen());
            if (current !== session.current || !uci) return;
            game.move(parseUciMove(uci));
            setMoves(game.history());
            setFen(game.fen());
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
            game.move({from, to, promotion: "q"});
            setMoves(game.history());
        } catch {
            return false; // illegal move
        }
        setFen(game.fen());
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
        if (piece && piece.color === turnOf(PLAYER)) {
            setSelected(clicked);
        } else {
            setSelected(null);
        }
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
        const matIndex = moves.length - 1;
        const newIndex = Math.max(-1, Math.min(index, matIndex));
        setCurrentMoveIndex(newIndex);
    }

    function previousMove() {
        goToMove(currentMoveIndex - 1);
    }

    function nextMove() {
        goToMove(currentMoveIndex + 1);
    }

    function firstMove() {
        goToMove(-1);
    }

    function lastMove() {
        goToMove(moves.length - 1);
    }

    return {fen, displayedFen, currentMoveIndex, phase, thinking, canMove, selected, legalTargets, moves, start, resign, onPlayerMove, onSquareClick, onPiecePress, goToMove, previousMove, nextMove, firstMove, lastMove};
}