import { Flow } from "@/components/react-flow/Flow";
import { layoutRoadmap } from "@/lib/dagre-layout";
import type { TextNode } from "@/types/react-flow";
import type { Edge } from "@xyflow/react";
import { createClient } from "@/lib/supabase/server";

type FlowData = {
  nodes: TextNode[];
  edges: Edge[];
};

type Props = {
  params: Promise<{ materiaCod: string }>;
};

export default async function Page({ params }: Props) {
  const { materiaCod } = await params;

  const supabase = await createClient();
  const { data } = supabase.storage.from("roadmaps").getPublicUrl(`${materiaCod}.json`);

  const response = await fetch(data.publicUrl);

  if (!response.ok) {
    return (
      <section className="flex flex-col w-full">
        <p className="text-sm text-red-600">No se pudo cargar el roadmap (HTTP {response.status}).</p>
      </section>
    );
  }

  const flowData: FlowData = await response.json();
  const layouted = layoutRoadmap(flowData.nodes, flowData.edges);

  return (
    <section className="flex flex-col w-full">
      <Flow initialNodes={layouted.nodes} initialEdges={layouted.edges} />
    </section>
  );
}
