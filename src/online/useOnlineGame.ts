import { useEffect, useState } from "react";
import {socket} from './socket'

export function useOnlineGame() {
    const [status, setStatus] = useState<"idle" | "waiting" | "playing">("idle");
    const [game, setGame] = useState(null);
    const [color, setColor] = useState<"white" | "black" | null>(null);

    useEffect(() => {
        function handleWaiting() {
            setStatus("waiting");
        }

        function handleMatchFound(data: any) {
            setGame(data.game);
            setColor(data.color);
            setStatus("playing");
        }

        socket.on("waitingForOpponent", handleWaiting);
        socket.on("matchFound", handleMatchFound);

        return () => {
            socket.off("waitingForOpponent", handleWaiting);
            socket.off("matchFound", handleMatchFound);
        };
    }, []);

    function findMatch() {
        if (!socket.connected) {
            socket.connect();
        }

        socket.emit("findMatch");
    }

    return {
        status, game, color, findMatch
    }

}