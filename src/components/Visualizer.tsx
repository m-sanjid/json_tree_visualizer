import { useState } from "react";
import {
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  type Node,
  type Edge,
} from "@xyflow/react";
import type { NodeData } from "../lib/types";
import TreeCanvas from "./Canvas";
import { jsonToFlow } from "../utils/jsonToFlow";

export default function JsonVisualizer() {
  const [jsonInput, setJsonInput] = useState(
    JSON.stringify(
      {
        user: { name: "Alice", age: 25, hobbies: ["reading", "cycling"] },
      },
      null,
      2,
    ),
  );

  const [nodes, setNodes, onNodesChange] = useNodesState<Node<NodeData>>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [highlightedNodeId, setHighlightedNodeId] = useState<string | null>(
    null,
  );

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      const { nodes: n, edges: e } = jsonToFlow(parsed);
      // clear highlight on new graph
      setHighlightedNodeId(null);
      setNodes(n);
      setEdges(e);
      setError(null);
    } catch {
      setError("Invalid JSON. Please fix syntax errors.");
    }
  };

  const handleClear = () => {
    setJsonInput("");
    setNodes([]);
    setEdges([]);
    setError(null);
    setSearchInput("");
    setHighlightedNodeId(null);
  };

  const handleSearch = () => {
    const query = searchInput.trim();
    if (!query) {
      // clear highlights if empty
      setHighlightedNodeId(null);
      setNodes((prev) =>
        prev.map((n) => ({ ...n, data: { ...n.data, isHighlighted: false } })),
      );
      return;
    }
    const match = nodes.find((n) => (n.data as any).path === query);
    const matchId = match?.id ?? null;
    setHighlightedNodeId(matchId);
    setNodes((prev) =>
      prev.map((n) => ({
        ...n,
        data: { ...n.data, isHighlighted: n.id === matchId },
      })),
    );
  };

  return (
    <div className="grid grid-cols-1 gap-6 p-2 md:grid-cols-3">
      <section className="col-span-1 flex flex-col gap-3">
        <h2 className="mt-12 text-lg font-medium">Paste or Type JSON</h2>
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          className="focus:ring-muted-foreground h-56 w-full resize-none rounded-md border border-neutral-300 bg-white p-3 font-mono text-sm shadow-sm focus:ring-2 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900"
          placeholder="Paste your JSON here..."
        />
        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 p-2 text-sm font-medium text-red-500 backdrop-blur-md dark:border-red-700 dark:bg-red-800/20">
            {error}
          </div>
        )}
        <div className="mt-2 flex gap-3">
          <button
            onClick={handleVisualize}
            className="flex-1 rounded-md bg-neutral-950 px-4 py-2 font-semibold text-white shadow transition-all duration-300 hover:bg-neutral-900 dark:bg-neutral-50 dark:text-black dark:hover:bg-neutral-200"
          >
            Visualize
          </button>
          <button
            onClick={handleClear}
            className="flex-1 rounded-md bg-neutral-500 px-4 py-2 font-semibold text-white shadow transition-all hover:bg-neutral-600"
          >
            Clear
          </button>
        </div>
      </section>

      <section className="col-span-2 w-full">
        <div className="relative mb-10">
          <div className="mt-3 flex gap-2">
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search by path (e.g., $.user.age)"
              className="focus:ring-muted-foreground flex-1 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800"
            />
            <button
              onClick={handleSearch}
              className="rounded-md bg-neutral-200 px-4 py-2 text-sm font-medium hover:bg-neutral-300 dark:bg-neutral-700 dark:hover:bg-neutral-600"
            >
              Search
            </button>
          </div>
          {searchInput && (
            <div className="absolute mt-1 text-xs">
              {highlightedNodeId ? (
                <span className="text-green-700 dark:text-green-400">
                  Match: {searchInput}
                </span>
              ) : (
                <span className="text-red-600 dark:text-red-400">No match</span>
              )}
            </div>
          )}
        </div>
        <ReactFlowProvider>
          <TreeCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
          />
        </ReactFlowProvider>
      </section>
    </div>
  );
}
