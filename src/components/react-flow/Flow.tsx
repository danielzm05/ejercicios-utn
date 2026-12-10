"use client";
import {
  ReactFlow,
  Controls,
  Background,
  BackgroundVariant,
  type Edge,
  type EdgeChangeset,
  type NodeChangeset,
  type NodeTypes,
} from "@xyflow/react";
import { useState, useCallback } from "react";
import CustomNode from "./CustomNode";
import type { TextNode } from "@/app/types/types";


const nodeTypes = {
  custom: CustomNode,
} satisfies NodeTypes;

export function Flow({
  initialNodes,
  initialEdges,
}: {
  initialNodes?: TextNode[];
  initialEdges?: Edge[];
}) {
  const [nodes, setNodes] = useState<TextNode[]>(initialNodes ?? []);
  const [edges, setEdges] = useState<Edge[]>(initialEdges ?? []);

  const onNodesChange = useCallback(
    (changes: NodeChangeset<TextNode>) =>
      setNodes((nodesSnapshot) => changes.applyTo(nodesSnapshot)),
    [],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChangeset<Edge>) =>
      setEdges((edgesSnapshot) => changes.applyTo(edgesSnapshot)),
    [],
  );

  return (
    <div className="h-[80vh] w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        zoomOnScroll={false}
        nodesDraggable={false}
        nodesConnectable={false}
        edgesFocusable={false}
        panOnDrag={false}
      >
        <Controls />
        <Background className="bg-background"  variant={BackgroundVariant.Lines}/>
      </ReactFlow>
    </div>
  );
}
