import type { Phase } from "./types"

export interface SaveGame {
    version: 1;
    startFen: string,
    phase: Phase,
    moves: string[], // san notation
}

export function saveGame(key: string, game: SaveGame) {
    try {
        localStorage.setItem(key, JSON.stringify(game));
    } catch {

    }
}

export function loadGame(key: string): SaveGame | null {
    try {
        const saved = localStorage.getItem(key);
        if (!saved) return null;
        const parsed = JSON.parse(saved) as SaveGame;
        return parsed.version === 1 ? parsed : null;
    } catch {
        return null;
    }
}

export function clearGame(key: string) {
    localStorage.removeItem(key);
}