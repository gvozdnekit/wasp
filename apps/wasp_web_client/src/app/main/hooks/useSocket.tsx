
import { useState } from "react";
import { useEffect } from 'react';
import io, { Socket } from 'socket.io-client';

export const useSocket = () => {

    const [socket, setSocket] = useState<Socket | null>(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const socketIo = io();

        socketIo.on('connect', () => {
            setIsConnected(true);
            console.log("connect to ws")
        });

        socketIo.on('disconnect', () => {
            setIsConnected(false);
        });

        setSocket(socketIo);

        return () => {
            socketIo.disconnect();
            console.log("disconnect to ws")
        };
    }, []);

    return { isConnected, socket };
};