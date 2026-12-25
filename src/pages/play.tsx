import { useState } from 'react';
import PlayChessboard from '../components/chessboard';
import { PlayButton, ResignButton } from '../components/button';

export default function PlayPage() {
    const [onGame, setOnGame] = useState(false); // true when the game is going
    const [endOfGame, setEndOfGame] = useState(false); // true when a winner is said
    const [winner, setWinner] = useState<string | null>(null); // indicates who wins the game

    /**
     * set the state of the game to true
     */
    function startGame() {
        setOnGame(true);
        setEndOfGame(false);
    }

    /**
     * set the state of the game to false
     */
    function Resign() {
        // set winner the player who didnt push the resign button. But how do i get that info?
        setOnGame(false);
        setEndOfGame(true);
    }
    return (
        <div>
            <div>
                <PlayChessboard onGame={onGame} setWinner={setWinner} setEndOfGame={setEndOfGame}/>
                {!onGame && <ResignButton onResign={Resign}></ResignButton>}
                {onGame && <PlayButton onStart={startGame}></PlayButton>}
            </div>
            {endOfGame ? (
                <p>End of the game. Winner is {winner}</p>
            ): (
                <p></p>
            )}
        </div>
    );
}