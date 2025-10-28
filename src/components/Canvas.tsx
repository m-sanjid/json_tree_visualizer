import { ReactFlow, Background, Controls } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import TooltipWrapper from "./Tooltip";
import type { CanvasProps } from "../lib/types";

export default function TreeCanvas({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
}: CanvasProps) {
  return (
    <div className="bg-card relative h-[600px] overflow-hidden rounded-md border">
      <ReactFlow
        nodes={nodes.map((node) => ({
          ...node,
          data: {
            ...node.data,
            label: (
              <TooltipWrapper
                content={
                  <>
                    <div>
                      <strong>Path:</strong> {node.data.path}
                    </div>
                    {node.data.value !== undefined && (
                      <div>
                        <strong>Value:</strong>{" "}
                        {JSON.stringify(node.data.value)}
                      </div>
                    )}
                  </>
                }
              >
                <div
                  onClick={() => navigator.clipboard.writeText(node.data.path)}
                  className={`rounded-[8px] border px-3 py-1 text-sm font-medium shadow-sm transition ${
                    node.data.isHighlighted
                      ? "border-primary/40 bg-primary/10 text-primary backdrop-blur-lg"
                      : "border-border bg-background/80 text-foreground hover:bg-accent/50 backdrop-blur-sm"
                  }`}
                >
                  {node.data.label}
                </div>
              </TooltipWrapper>
            ),
          },
        }))}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      >
        <Background color="var(--color-border)" gap={16} />
        <Controls className="bg-neutral-100 text-black dark:bg-neutral-700" />
      </ReactFlow>
    </div>
  );
}
