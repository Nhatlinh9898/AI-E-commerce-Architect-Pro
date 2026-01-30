
import React from 'react';
import { Edge, Node } from '../types';
import { COLORS } from '../constants';

interface ArchitectureEdgesProps {
  edges: Edge[];
  nodes: Node[];
}

const ArchitectureEdges: React.FC<ArchitectureEdgesProps> = ({ edges, nodes }) => {
  const getNodeById = (id: string) => nodes.find(n => n.id === id);

  return (
    <g>
      {edges.map((edge) => {
        const fromNode = getNodeById(edge.from);
        const toNode = getNodeById(edge.to);

        if (!fromNode || !toNode) return null;

        const startX = fromNode.x + fromNode.width / 2;
        const startY = fromNode.y + fromNode.height;
        const endX = toNode.x + toNode.width / 2;
        const endY = toNode.y;

        // Curved path calculation
        const controlY = (startY + endY) / 2;
        const pathData = `M ${startX} ${startY} C ${startX} ${controlY}, ${endX} ${controlY}, ${endX} ${endY}`;

        return (
          <g key={edge.id}>
            <defs>
              <marker
                id={`arrowhead-${edge.id}`}
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
              </marker>
            </defs>
            <path
              d={pathData}
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              className="flow-path"
              markerEnd={`url(#arrowhead-${edge.id})`}
            />
          </g>
        );
      })}
    </g>
  );
};

export default ArchitectureEdges;
