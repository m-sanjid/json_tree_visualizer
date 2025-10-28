import type { Node, Edge } from "@xyflow/react";

export interface TreeData {
  id: string;
  label: string;
  type: "object" | "array" | "primitive";
  value?: any;
  path: string;
  children?: TreeData[];
}

export interface TreeVisualizationProps {
  data: TreeData;
  onSearch: (path: string) => void;
  highlightedNodeId: string | null;
  searchPath: string;
}

export type NodeData = {
  label: React.ReactNode;
  path: string;
  value: unknown;
  type: "object" | "array" | "primitive";
  isHighlighted?: boolean;
} & Record<string, unknown>;

export interface CanvasProps {
  nodes: Node<NodeData>[];
  edges: Edge[];
  onNodesChange: (changes: any) => void;
  onEdgesChange: (changes: any) => void;
  fitView?: () => void;
  zoomIn?: () => void;
  zoomOut?: () => void;
  highlightedNodeId?: string | null;
}
