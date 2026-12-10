import { Flow } from "@/components/react-flow/Flow";
import { layoutRoadmap } from "@/lib/dagre-layout";
import type { TextNode } from "@/app/types/types";
import type { Edge } from "@xyflow/react";
import { createClient } from '@/lib/supabase/server'

type Props = {
  params: Promise<{ materiaCod: string }>;
};

const nodes: TextNode[] = [
  { id: "inicio", type: "custom", position: { x: 0, y: 0 }, data: { text: "Inicio" } },
  { id: "u1", type: "custom", position: { x: 0, y: 0 }, data: { text: "Unidad 1 · Fundamentos" } },
  { id: "u1.1", type: "custom", position: { x: 0, y: 0 }, data: { text: "Unidad 1.1 · Fundamentos" } },
];

const edges: Edge[] = [
  { id: "e-inicio-u1", source: "inicio", target: "u1", type: "step" },
  { id: "e-inicio-u1.1", source: "inicio", target: "u1.1", type: "step" },
];

export default function Page() {

  const layouted = layoutRoadmap(nodes, edges);

  return (
    <section className="flex flex-col w-full">
      <Flow initialNodes={layouted.nodes} initialEdges={layouted.edges} />
    </section>
  );
}
