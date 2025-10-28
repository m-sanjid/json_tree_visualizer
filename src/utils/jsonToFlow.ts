import type { Node, Edge } from "@xyflow/react";
import type { NodeData } from "../lib/types";

let nodeIdCounter = 1;

interface FlowData {
  nodes: Node<NodeData>[];
  edges: Edge[];
}

export function jsonToFlow(data: any): FlowData {
  nodeIdCounter = 1;
  const nodes: Node<NodeData>[] = [];
  const edges: Edge[] = [];

  const horizontalSpacing = 200;
  const verticalSpacing = 100;

  function traverse(
    value: any,
    parentId: string | null,
    depth: number,
    xOffset: number,
    path: string,
  ): number {
    const id = `n${nodeIdCounter++}`;
    let label = "";
    let type = "primitive";

    if (Array.isArray(value)) {
      label = path.split(".").pop() + " [Array]";
      type = "array";
    } else if (typeof value === "object" && value !== null) {
      label = path.split(".").pop() + " {Object}";
      type = "object";
    } else {
      const key = path.split(".").pop();
      label = `${key}: ${JSON.stringify(value)}`;
      type = "primitive";
    }

    const bgColor =
      type === "object" ? "#8b5cf6" : type === "array" ? "#22c55e" : "#f97316";

    nodes.push({
      id,
      data: {
        label,
        path,
        value: value,
        type: type as NodeData["type"],
      },
      position: { x: xOffset, y: depth * verticalSpacing },
      style: {
        backgroundColor: bgColor,
        color: "white",
        padding: 2,
        borderRadius: 10,
        fontSize: 12,
        border: "1px solid rgba(0,0,0,0.1)",
        width: "auto",
        cursor: "pointer",
      },
    });

    if (parentId) {
      edges.push({ id: `e${parentId}-${id}`, source: parentId, target: id });
    }

    if (typeof value === "object" && value !== null) {
      const entries = Array.isArray(value)
        ? value.map((v, i) => [i, v])
        : Object.entries(value);

      let childXOffset =
        xOffset - ((entries.length - 1) * horizontalSpacing) / 2;
      for (const [key, val] of entries) {
        traverse(val, id, depth + 1, childXOffset, `${path}.${key}`);
        childXOffset += horizontalSpacing;
      }
    }

    return xOffset;
  }

  traverse(data, null, 0, 0, "$");
  return { nodes, edges };
}
