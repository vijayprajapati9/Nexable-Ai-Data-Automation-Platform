interface AINetworkProps {
  className?: string;
}

interface Node {
  x: number;
  y: number;
  r: number;
}

/**
 * Decorative floating AI network SVG.
 * Place absolutely; pointer-events disabled.
 */
export default function AINetwork({ className = "" }: AINetworkProps) {
  const nodes: Node[] = [
    { x: 90, y: 80, r: 5 },
    { x: 220, y: 40, r: 3.5 },
    { x: 360, y: 110, r: 4 },
    { x: 480, y: 60, r: 3 },
    { x: 150, y: 200, r: 4 },
    { x: 300, y: 230, r: 5 },
    { x: 460, y: 200, r: 3.5 },
    { x: 80, y: 320, r: 3 },
    { x: 240, y: 360, r: 4 },
    { x: 410, y: 340, r: 4.5 },
  ];
  
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [0, 4], [1, 4], [2, 5],
    [4, 5], [5, 6], [3, 6], [4, 7], [5, 8], [6, 9],
    [7, 8], [8, 9], [2, 6], [1, 5],
  ];
  
  return (
    <svg
      viewBox="0 0 560 420"
      className={`ai-network ${className}`}
      aria-hidden
    >
      <defs>
        <linearGradient id="ai-edge" x1="0" x2="1">
          <stop offset="0" stopColor="#FFC801" stopOpacity="0.0" />
          <stop offset="0.5" stopColor="#FFC801" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF9932" stopOpacity="0.0" />
        </linearGradient>
        <radialGradient id="ai-node" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFC801" />
          <stop offset="1" stopColor="#FF9932" stopOpacity="0.2" />
        </radialGradient>
        <filter id="ai-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#ai-glow)">
        {edges.map(([a, b], i) => {
          const A = nodes[a], B = nodes[b];
          return (
            <line
              key={i}
              x1={A.x} y1={A.y} x2={B.x} y2={B.y}
              stroke="url(#ai-edge)"
              strokeWidth="1"
              className="ai-edge"
              style={{ animationDelay: `${(i % 6) * 0.4}s` }}
            />
          );
        })}
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x} cy={n.y} r={n.r}
            fill="url(#ai-node)"
            className="ai-node"
            style={{ animationDelay: `${(i % 5) * 0.6}s` }}
          />
        ))}
        {/* travelling pulses along a few edges */}
        {edges.slice(0, 6).map(([a, b], i) => {
          const A = nodes[a], B = nodes[b];
          return (
            <circle key={`p${i}`} r="2" fill="#FFC801" className="ai-pulse">
              <animate
                attributeName="cx"
                from={A.x.toString()} to={B.x.toString()}
                dur={`${3 + i * 0.6}s`} repeatCount="indefinite"
                begin={`${i * 0.5}s`}
              />
              <animate
                attributeName="cy"
                from={A.y.toString()} to={B.y.toString()}
                dur={`${3 + i * 0.6}s`} repeatCount="indefinite"
                begin={`${i * 0.5}s`}
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur={`${3 + i * 0.6}s`} repeatCount="indefinite"
                begin={`${i * 0.5}s`}
              />
            </circle>
          );
        })}
      </g>
    </svg>
  );
}
