"use client"
import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Header } from "@/components/Header"
import { BodyLayout } from './components/BodyLayout';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { TextNode } from '@/app/main/components/flow/nodes';

import { useEffect } from 'react';
import io, { Socket } from 'socket.io-client';

const initialNodes = [
  { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' }, type: "input" },
  { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Node 2' }, type: "output"},
  { id: 'n3', position: { x: 0, y: 200 }, data: { label: 'Node 3' }, type: "textNode" },
];
const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];

const nodeTypes = {
  textNode: TextNode,
};

export const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    const socketIo = io();

    socketIo.on('connect', () => {
      setIsConnected(true);
    });

    socketIo.on('disconnect', () => {
      setIsConnected(false);
    });

    socketIo.on('every_time_message', (msg: string) => {
      console.log(msg)
      setMessages((prevMessages) => [...prevMessages, msg]);
    });

    setSocket(socketIo);

    return () => {
      socketIo.disconnect();
    };
  }, []);

  const sendMessage = (message: string) => {
    if (socket) {
      socket.emit('chat message', message);
    }
  };

  return { isConnected, messages, sendMessage };
};

export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const { isConnected, messages, sendMessage } = useSocket();

  useEffect(() => {
    const socket = io();
    
    socket.on('connect', () => {
      console.log('Connected to server');
    });

    return () => {
      socket.disconnect();
    };
  }, []);


  const onNodesChange = useCallback(
    (changes) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );
  const onClick = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(messages)
    console.log(isConnected)
    sendMessage("Test message");
  }
  return (
    <>
      <Header />
      <BodyLayout>
        <Grid size={9}>
          <Stack spacing={2} style={{ height: "90vh" }}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              fitView
            />
          </Stack>
        </Grid>
        <Grid size={3}>
          <div>Tools</div>
          <button onClick={onClick} type='button'>send message</button>
        </Grid>
      </BodyLayout>
    </>
  );
}