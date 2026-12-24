import {useState, useRef } from 'react';
import { Chessboard, /*type PieceDropHandlerArgs*/ } from 'react-chessboard';
import { Chess } from 'chess.js';
import './components.css'

export default function PlayChessboard() {
    const chessGameRef = useRef(new Chess());
    const chessGame = chessGameRef.current;

    //const [chessPosition, setChessPosition] = useState(chessGame.fen());

    /*
    function onPieceDrop({sourceSquare, targetSquare}: PieceDropHandlerArgs) {
        if (!targetSquare) {
            return false;
        }

    {
            chessGame.move({
                from: sourceSquare,
                to: targetSquare,
                promotion: 'q'
            })
        }
    }*/
    const chessboardOptions = {
    };
    return (
        <div className='chessboard-container'>
            <Chessboard options={chessboardOptions}/>
        </div>
    );
}