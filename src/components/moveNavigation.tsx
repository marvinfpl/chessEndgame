import { Chess } from "chess.js";

export function getPositionAtMove(startFen: string, moves: string[], index: number): string {
    const game = new Chess(startFen);

    for (let i = 0; i <= index && i < moves.length; i++) {
        game.move(moves[i]);
    }

    return game.fen();
}