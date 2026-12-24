import { useState } from 'react';
import PlayChessboard from '../components/chessboard';
import { PlayButton, ResignButton } from '../components/button';

export default function PlayPage() {
    const [onGame, setOnGame] = useState(false);

    /**
     * set the state of the game to true
     */
    function startGame() {
        setOnGame(true);
    }

    /**
     * set the state of the game to false
     */
    function Resign() {
        setOnGame(false);
    }
    return (
        <div>
            <PlayChessboard onGame={onGame}/>
            {onGame ? (
                <ResignButton onResign={Resign}></ResignButton>
            ) : (
                <PlayButton onStart={startGame}></PlayButton>
            )}
        </div>
    );
}