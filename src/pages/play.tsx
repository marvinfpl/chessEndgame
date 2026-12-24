import { useState } from 'react';
import PlayChessboard from '../components/chessboard';
import PlayButton from '../components/button';

export default function PlayPage() {
    const [onGame, setOnGame] = useState(false);

    function startGame() {
        setOnGame(true);
    }
    return (
        <div>
            <PlayChessboard onGame={onGame}/>
            <PlayButton onStart={startGame} onGame={onGame}></PlayButton>
        </div>
    );
}