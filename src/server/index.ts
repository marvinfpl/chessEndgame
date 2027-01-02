import { Server } from 'socket.io';
import { createServer } from 'node:http';
import express from 'express';
import { registerMatchmaking } from '../online/matchmaking';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: 'http://localhost:3000',
    }
});

io.on('connection', (socket) => {
    console.log("connected:", socket.id);
    registerMatchmaking(io, socket);
});

httpServer.listen(3000);