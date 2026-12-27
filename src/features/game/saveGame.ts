import type { Phase } from "./useEngineGame"

export interface SaveGame {
    id: string
    fen: string,
    phase: Phase,
    moves: string[],
}

export function saveGame(game: SaveGame) {
    localStorage.setItem(game.id, JSON.stringify(game));
}

export function loadGame(id: string): SaveGame | null {
    const saved = localStorage.getItem(id);
    if (!saved) return null;
    try {
        return JSON.parse(saved) as SaveGame;
    } catch {
        return null;
    }
}

export function clearGame(id: string) {
    localStorage.removeItem(id);
}