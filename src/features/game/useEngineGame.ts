import {useRef, useState} from 'react';
import {Chess, type Square} from 'chess.js';
import {useStockfish} from '../engine/useStockfish';
import { getGameResult } from './gameResult';
import {parseUciMove} from './uci';
import {type Color, type GameResult} from "./types";

export type Phase = 
    | {status: 'idle'}
    | {status: 'playing'}
    | {status: 'over', result: GameResult}

const PLAYER: Color = "white";
const ENGINE: Color = "black";
const turnOf = (color: Color) => (color === 'white' ? 'w' : 'b');

export function useEngineGame(startFen: string, skillLevel: number) {
    const engine = useStockfish(skillLevel);
    const [game] = useState(() => new Chess(startFen));
    const [fen, setFen] = useState(game.fen());
    const [phase, setPhase] = useState<Phase>({status: "idle"});
    const [thinking, setThinking] = useState(false);
    const [selected, setSelected] = useState<Square | null>(null);
    const [moves, setMoves] = useState<string[]>([]);
    const session = useRef(0); // change each new game

    const canMove = phase.status === "playing" && !thinking && game.turn() === turnOf(PLAYER);
    const legalTargets: Square[] = selected ? game.moves({square: selected, verbose: true}).map((m) => m.to) : [];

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
            setMoves(moves.concat(uci));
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
            setMoves(moves.concat(to));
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

    function onPiecePress(square: string) {
        if (!canMove) return;
        const from = square as Square;
        const piece = game.get(from);
        if (piece && piece.color === turnOf(PLAYER)) setSelected(from);
    }

    return {fen, phase, thinking, canMove, selected, legalTargets, moves, start, resign, onPlayerMove, onSquareClick, onPiecePress};
}