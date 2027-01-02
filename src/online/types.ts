export type PlayerId = string;
export type GameId = string;


// use it for the database
export type ChessPlayer = {
    id: PlayerId,
    name: string,
    email: string,
    elo: number, // handles one timecontrol rn
    gameIds: GameId[],
}

export type ChessGame = {
    id: GameId,
    white: PlayerId,
    black: PlayerId,
    startFen: string,
    status: "playing" | "over",
}

export type waitingPlayer = {
    socketId: string,
    playerId: PlayerId,
    elo: number,
}

export type GameQueue = Map<string, waitingPlayer>;