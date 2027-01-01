import { useEffect, useState } from "react";
import {socket} from './socket';

interface GameState {
    fen: string;
    moves: string[];
    turn: "white" | "black";
    isGameOver: boolean;
    isCheckmate: boolean;
    isDraw: boolean;
}

export function useOnlineGame() {
    const [roomId, setRoomId] = useState<string | null>(null);
    const [color, setColor] = useState<"white" | "black" | null>(null);
    const [state, setState] = useState<GameState | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        socket.on("gameUpdated", setState);
        socket.on("playedJoined", ({ state }) => setState(state));

        return () => {
            socket.off("gameUpdated", setState);
            socket.off("playedJoined");
        }
    }, []);

    function createGame(startFen: string) {
        socket.emit("createGame", { startFen }, (response: any) => {
            if (!response.success) {
                setError(response.error);
                return;
            }

            setRoomId(response.roomId);
            setColor(response.color);
            setState(response.state);
        });
    }

    function joinGame(id: string) {
        socket.emit("joinGame", {roomId: id}, (response: any) => {
            if (!response.success) {
                setError(response.error);
                return;
            }

            setRoomId(response.roomId);
            setColor(response.color);
            setState(response.state);
        });
    }

    function playMove(from: string, to: string) {
        if (!roomId) return;

        socket.emit("makeMove", {roomId, from, to}, (response: any) => {
            if (!response.success) {
                setError(response.error);
            }
        });
    }

    return {
        roomId, color, state, error, createGame, joinGame, playMove
    };
}