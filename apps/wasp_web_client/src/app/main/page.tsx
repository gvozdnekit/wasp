"use client"
import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, Position, useNodesState } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Header } from "@/components/Header"
import { BodyLayout } from './components/BodyLayout';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { TextNode, NodeWithToolbar } from '@/app/main/components/flow/nodes';
import { useSetSocketListener } from './hooks';

const initialNodes = [
  { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' }, type: "input" },
  { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Node 2' }, type: "output" },
  // { id: 'n3', position: { x: 0, y: 200 }, data: { label: 'Node 3' }, type: "textNode" },
  { id: 'n4', position: { x: 0, y: 200 }, data: { label: 'Node 4', toolbarPosition: Position.Right }, type: "mainNode" },
];
const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];

const nodeTypes = {
  textNode: TextNode,
  mainNode: NodeWithToolbar
};

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges] = useState(initialEdges)

  const { messages } = useSetSocketListener("every_time_message")

  const onEdgesChange = useCallback(
    (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );

  // const forceToolbarVisible = useCallback((enabled) =>{
  //   console.log(`enabled=${enabled}`);
  //   setNodes((nodes) =>
  //     nodes.map((node) => ({
  //       ...node,
  //       data: { ...node.data, forceToolbarVisible: enabled },
  //     })),
  //   )},
  //   [setNodes],
  // );

  const onClick = (e: React.FormEvent) => {
    e.preventDefault()
    console.warn("Any log message")
    console.log(messages)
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
          <button onClick={onClick} type='button'>show messages</button>
        </Grid>
      </BodyLayout>
    </>
  );
}