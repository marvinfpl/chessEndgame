import {useState, useRef, useEffect } from 'react';
import { Chessboard, type PieceDropHandlerArgs} from 'react-chessboard';
import { Chess } from 'chess.js';
import './components.css'

export default function PlayChessboard() {
    const chessGameRef = useRef(new Chess());
    const chessGame = chessGameRef.current;

    const [chessPosition, setChessPosition] = useState(chessGame.fen());

    /**
     * 
     * @param sourceSquare - initial square of the piece you want to move
     * @param targetSquare - final square where you want to move the piece
     * @returns - true if move is valid 
     */
    function onPieceDrop({sourceSquare, targetSquare}: PieceDropHandlerArgs): boolean {
        if (!targetSquare) {
            return false;
        }

        try {
            chessGame.move({
                from: sourceSquare,
                to: targetSquare,
                promotion: 'q'
            })

            setChessPosition(chessGame.fen());

            // make a move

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
        </div>
    );
}