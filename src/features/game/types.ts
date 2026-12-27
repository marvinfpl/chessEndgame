export type Color = "white" | "black";

export type GameResult = {winner: Color, reason: "Checkmate" | "resign"} | {winner: null, reason: "Stalemate" | "Draw" | "ThreeFoldRepetition" | "FiftyMovesRule" | "InsufficientMaterial"};

