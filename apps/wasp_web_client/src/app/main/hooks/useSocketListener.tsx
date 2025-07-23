
import { useState } from "react";
import { useEffect } from 'react';
import { useSocket } from "./useSocket";

export const useSetSocketListener = (socket_event: string) => {

    const { isConnected, socket } = useSocket()
    const [messages, setMessages] = useState<string[]>([]);

    useEffect(() => {
        console.log(`Try listen socket_event=${socket_event}`)
        if (socket && isConnected) {
            socket.on(socket_event, (msg: string) => {
                // TODO add any handler
                console.log(msg)
                setMessages((prevMessages) => [...prevMessages, msg]);
            });
        }
    }, [socket, isConnected]);

    return { messages };
};