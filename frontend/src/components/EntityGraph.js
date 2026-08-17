import React, { useEffect, useState } from "react";
import { apiEntityGraph } from "../api";

const EntityGraph = () => {
  const [graph, setGraph] = useState({ nodes: [], edges: [] });

  useEffect(() => {
    async function fetchData() {
      const data = await apiEntityGraph();
      setGraph(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h2>Suspect Network Graph</h2>
      {/* Use graph library like vis.js, sigma.js, or D3 for visualization */}
      <ul>
        {graph.nodes.map((node, idx) => (
          <li key={idx}>{node.label}</li>
        ))}
      </ul>
      {/* edges can be visualized as lines/arcs in a real graph UI */}
    </div>
  );
};

export default EntityGraph;
