import { Server } from 'socket.io';
import { createServer } from 'http';
import express from 'express';

const app = express();
const httpServer = createServer(app);

export const io = new Server(httpServer, {
    cors: {
        origin: 'http://localhost:3000',
    }
});

io.on('connection', (socket) => {
    console.log('user connected');
    socket.on('sendMessage:', (msg) => {
        console.log(msg);
    })
})

httpServer.listen(3000);

