
import React from 'react';
import { Node, LayerType } from '../types';
import { COLORS, getIcon } from '../constants';

interface ArchitectureNodeProps {
  node: Node;
  isSelected: boolean;
  onSelect: (node: Node) => void;
}

const ArchitectureNode: React.FC<ArchitectureNodeProps> = ({ node, isSelected, onSelect }) => {
  const color = COLORS[node.layer];
  
  return (
    <g 
      className={`cursor-pointer transition-all duration-300 group ${isSelected ? 'scale-105' : 'hover:scale-102'}`}
      onClick={() => onSelect(node)}
      transform={`translate(${node.x}, ${node.y})`}
    >
      {/* Background with Glow */}
      <rect
        width={node.width}
        height={node.height}
        rx="8"
        fill="#1e293b"
        stroke={color}
        strokeWidth={isSelected ? 3 : 2}
        className="transition-all"
        style={{ filter: isSelected ? `drop-shadow(0 0 8px ${color})` : 'none' }}
      />
      
      {/* Icon Area */}
      <rect
        x="10"
        y="10"
        width="36"
        height="36"
        rx="6"
        fill={color}
        fillOpacity="0.15"
      />
      
      <foreignObject x="18" y="18" width="20" height="20">
        <div className="flex items-center justify-center">
          {getIcon(node.icon, 20, color)}
        </div>
      </foreignObject>

      {/* Text Info */}
      <text
        x="56"
        y="28"
        fill="white"
        fontSize="14"
        fontWeight="600"
        className="select-none"
      >
        {node.label}
      </text>

      {/* Sub-items if any */}
      {node.subItems && (
        <text
          x="56"
          y="44"
          fill="#94a3b8"
          fontSize="10"
          className="select-none"
        >
          {node.subItems.join(' • ')}
        </text>
      )}

      {/* Indicator */}
      {isSelected && (
        <circle
          cx={node.width - 15}
          cy="15"
          r="4"
          fill={color}
          className="node-pulse"
        />
      )}
    </g>
  );
};

export default ArchitectureNode;
