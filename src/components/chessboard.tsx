import {useState, useRef, useEffect} from 'react';
import { Chessboard, type PieceDropHandlerArgs} from 'react-chessboard';
import { Chess } from 'chess.js';
import { StockfishEngine } from '../features/stockfishEngine';
import './components.css'


interface PlayChessboardProp {
    onGame: boolean,
    setWinner: (winner: string | null) => void,
    setEndOfGame: (isEnd: boolean) => void,
}

export default function PlayChessboard({ onGame, setWinner, setEndOfGame }: PlayChessboardProp) {
    const chessGameRef = useRef(new Chess());
    const chessGame = chessGameRef.current;

    const [chessPosition, setChessPosition] = useState(chessGame.fen());
    const [thinking, setThinking] = useState(false);
     
    const engineRef = useRef<StockfishEngine | null>(null);

    // create a stockfish web worker when onGame is true and destroy it at the end of the game
    useEffect(() => {
        if (!onGame) return;

        const engine = new StockfishEngine();
        engineRef.current  = engine;
        engine.setSkillLevel(1);

        return () => {
            engine.destroy();
            engineRef.current = null;
        }
    }, [onGame]);


    /**
     * play the best move according to the level of the engine
     */
    async function playEngineMove() {
        const engine = engineRef.current;

        if (!engine) return;
        setThinking(true);

        try {
            const bestMove = await engine.getBestMove(chessGame.fen());
            chessGame.move({
                from: bestMove.slice(0,2),
                to: bestMove.slice(2,4),
                promotion: bestMove[4] ?? "q",
            });
            setChessPosition(chessGame.fen());
        } catch (error) {
            console.error("Stockfish error: ", error);
        } finally {
            setThinking(false);
        }
    }

    function checkWinner() {
        if (chessGame.isCheckmate()) {
            setEndOfGame(true);
            const winner = chessGame.turn() === 'w' ? 'black' : 'white';
            return winner;
        }
        if (chessGame.isDraw() || chessGame.isDrawByFiftyMoves() || chessGame.isThreefoldRepetition() || chessGame.isStalemate()) {
            setEndOfGame(true);
            return "draw";
        }
        return null;
    }

    /**
     * 
     * @param sourceSquare - initial square of the piece you want to move
     * @param targetSquare - final square where you want to move the piece
     * @returns - true if move is valid 
     */
    function onPieceDrop({sourceSquare, targetSquare}: PieceDropHandlerArgs): boolean {
        if (!targetSquare || !onGame || thinking) {
            return false;
        }

        try {
            const move = chessGame.move({
                from: sourceSquare,
                to: targetSquare,
                promotion: 'q'
            })

            if (!move) return false;

            setChessPosition(chessGame.fen());
            setWinner(checkWinner());

            void playEngineMove();
            setWinner(checkWinner());

            return true;
        } catch {
            return false;
        }
    }

    const chessboardOptions = {
        position: chessPosition,
        onPieceDrop,
        id: 'play-chessboard'
    };

    return (
        <div className='chessboard-container'>
            <Chessboard options={chessboardOptions}/>
            {thinking ?  (
                <p>Stockfish is thinking ... </p>
            ) : (
                <p> Your turn! </p>
            )}
        </div>
    );
}