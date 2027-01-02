export type ChessGame = {
    id: string,
    white: ChessPlayer, // or chessplayer.id?
    black: ChessPlayer,
    startFen: string,
}

// use it for the database
export type ChessPlayer = {
    id: string,
    name: string,
    email: string,
    elo: number, // handles one timecontrol rn
    gamesId: ChessGame,
}