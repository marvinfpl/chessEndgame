import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { Chess } from 'chess.js'
import { randomUUID } from 'crypto';

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
}))

const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ["GET", "POST"],
    }
});

interface Room {
    game: Chess,
    white: string,
    black: string | null,
}

const rooms = new Map<string, Room>();

function getGameState(room: Room) {
    return {
        fen: room.game.fen(),
        moves: room.game.history(),
        turn: room.game.turn(),
        isGameOver: room.game.isCheckmate(),
        isDraw: room.game.isDraw(),
    };
}

io.on("connection", (socket) => {
    console.log("Connected:", socket.id);

    // create a private game
    socket.on("createGame", ({ startFen }, callback) => {
        const roomId = randomUUID().slice(0,8);

        const room: Room = {
            game: new Chess(startFen),
            white: socket.id,
            black: null,
        };

        rooms.set(roomId, room);
        socket.join(roomId)

        callback({
            success: true,
            roomId,
            color: "white",
            state: getGameState(room)
        });
    });

    socket.on("joinGame", ({ roomId }, callback) => {
        const room = rooms.get(roomId);

        if (!room) {
            callback({ success: false, error: "Game not found" });
            return;
        }

        if (room.black !== null) {
            callback({ success: false, error: "Game is full" });
            return;
        }

        room.black = socket.id;
        socket.join(roomId);

        callback({
            success: true,
            roomId,
            color: "black",
            state: getGameState(room),
        });

        io.to(roomId).emit("playerJoined", {
            state: getGameState(room)
        });
    });

    socket.on("makeMove", ({ roomId, from, to, promotion }, callback) => {
        const room = rooms.get(roomId);

        if (!room) {
            callback({ success: false, error: "Game not found" });
            return;
        }

        const color = room.white === socket.id ? "w" : room.black === socket.id ? "b" : null;

        if (!color || room.game.turn() !== color) {
            callback({ success: false, error: "Not your turn" });
            return;
        }

        try {
            room.game.move({
                from, to, promotion: promotion ?? "q"
            });
            const state = getGameState(room);
            io.to(roomId).emit("gameUpdated", state);
            callback({success: true});
        } catch {
            callback({ success: false, error: "Illegal move"});
        }
    });

    socket.on("disconnect", () => {
        console.log("Disconnected:", socket.id);
    });

    httpServer.listen(3000, () => {
        console.log("Server running on port 3000");
    })
})