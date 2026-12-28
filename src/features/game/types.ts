export type Color = "white" | "black";

export type GameResult = {winner: Color, reason: "checkmate" | "resignation"} | {winner: null, reason: "stalemate" | "draw" | "threefold_repetition" | "fifty_move_rule" | "insufficient_material"};

export type Phase = 
    | {status: "idle"}
    | {status: "playing"}
    | {status: "over"; result: GameResult};

export type PlayedMove = {san: string, from: string, to: string, fen: string};