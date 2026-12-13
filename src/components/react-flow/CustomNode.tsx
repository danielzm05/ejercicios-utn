import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { TextNode } from "@/types/react-flow";

export default function CustomNode({ data, selected }: NodeProps<TextNode>) {
  return (
    <div
      className={`nodrag nowheel font-font1 text-base min-w-40 max-w-80 rounded-sm border-2 p-4 text-t1 transition-colors bg-card${
        selected ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-900" : " dark:border-zinc-700"
      }`}
    >
      <p className="font-sm text-center">{data.text}</p>
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  );
}
