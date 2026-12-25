import {type Chess} from 'chess.js'
import {type GameResult} from './types'


/**
 * 
 * @param game - actual state of the chess game
 * @returns - the result of the game
 */
export function getGameResult(game: Chess): GameResult | null {
    if (game.isCheckmate()) {
        return {winner: game.turn() === 'w' ? 'black' : 'white', reason: "Checkmate"};
    }
    if (game.isStalemate()) return {winner: null, reason: "Stalemate"};
    if (game.isDraw()) return {winner: null, reason: "Draw"};
    if (game.isThreefoldRepetition()) return {winner: null, reason: "ThreeFoldRepetition"};
    return null;
}