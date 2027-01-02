import type { Server, Socket } from 'socket.io';
import { randomUUID } from "node:crypto";
import type { ChessGame, GameQueue } from './types';

const queue: GameQueue = new Map();
const games = new Map<string, ChessGame>();

const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export function registerMatchmaking(io: Server, socket: Socket) {
    socket.on('findMatch', () => {
        if (queue.has(socket.id)) return;

        const waitingEntry = queue.entries().next();

        if (waitingEntry.done) {
            queue.set(socket.id, {
                socketId: socket.id,
                playerId: socket.id,
                elo: 1800, // set the player's elo
            });

            socket.emit('waitingForOpponent');
            return;
        }

        const [waitingSocketId] = waitingEntry.value;
        queue.delete(waitingSocketId);

        const gameId = randomUUID();

        const game: ChessGame = {
            id: gameId,
            white: waitingSocketId,
            black: socket.id,
            startFen: START_FEN,
            status: "playing",
        };

        games.set(gameId, game);

        const waitingSocket = io.sockets.sockets.get(waitingSocketId);

        if (!waitingSocket) {
            games.delete(gameId);
            queue.set(socket.id, {
                socketId: socket.id,
                playerId: socket.id,
                elo: 1800,
            });
            socket.emit('waitingForOpponent');
            return;
        }

        waitingSocket.join(gameId);
        socket.join(gameId);

        waitingSocket.emit("matchFound", {
            game, 
            color: "white",
        });

        socket.emit("matchFound", {
            game,
            color: "black"
        });

        console.log("Game created", gameId);
    })

    socket.on("cancelSearch", () => {
        queue.delete(socket.id);
        socket.emit("searchCancelled");
    });

    socket.on("disconnect", () => {
        queue.delete(socket.id);
        console.log("PLayer Disconnected", socket.id);
    });
}