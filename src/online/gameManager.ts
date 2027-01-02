import { io } from '../server/index';

io.on('createGame', (socket) => {
    // add a player to a queue of available games I guess
})

io.off('destroyGame', (socket) => {
    
})