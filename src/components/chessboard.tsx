import {Chessboard, type PieceDropHandlerArgs} from 'react-chessboard';
import './components.css';

interface PlayChessboardProps {
    fen: string;
    onMove: (from: string, to: string) => boolean;
}

export default function PlayChessboard({fen, onMove}: PlayChessboardProps) {
    function handleDrop({sourceSquare, targetSquare}: PieceDropHandlerArgs) {
        if (!targetSquare) return false;
        return onMove(sourceSquare, targetSquare);
    }

    return (
        <div className="chessboard-container">
            <Chessboard options={{id: 'play-chessboard', position: fen, onPieceDrop: handleDrop}}></Chessboard>
        </div>
    );
}