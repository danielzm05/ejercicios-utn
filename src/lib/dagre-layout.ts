import dagre from "@dagrejs/dagre";
import type { Edge } from "@xyflow/react";
import type { TextNode } from "@/app/types/types";

const NODE_WIDTH = 220;
const NODE_HEIGHT = 70;

export function layoutRoadmap(
  nodes: TextNode[],
  edges: Edge[],
  direction: "TB" | "LR" = "TB",
) {
  const graph = new dagre.graphlib.Graph().setDefaultEdgeLabel(() => ({}));

  graph.setGraph({ rankdir: direction, nodesep: 50, ranksep: 70 });

  nodes.forEach((node) =>
    graph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT }),
  );
  edges.forEach((edge) => graph.setEdge(edge.source, edge.target));

  dagre.layout(graph);

  return {
    nodes: nodes.map((node) => {
      const { x, y } = graph.node(node.id);
      return {
        ...node,
        position: { x: x - NODE_WIDTH / 2, y: y - NODE_HEIGHT / 2 },
      };
    }),
    edges,
  };
}
