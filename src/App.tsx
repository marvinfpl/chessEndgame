/*import React, { useState, useEffect } from 'react';
import { socket } from './online/socket';*/

import PlayPage from './pages/play'
import './App.css'

export default function App() {
    /*
    const [isConnected, setIsConnected] = useState(socket.connected);

    useEffect(() => {
        function onConnect() {
            setIsConnected(true);
        }

        function onDisconnect() {
            setIsConnected(false);
        }

        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
        };
    }, []);
    */
    return (
        <PlayPage></PlayPage>
    );
}