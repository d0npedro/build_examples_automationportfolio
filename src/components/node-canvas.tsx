type Layout = {
  nodes: Array<{ x: number; y: number; w: number; h: number }>;
  edges: Array<[number, number]>;
};

const layouts: Layout[] = [
  {
    nodes: [
      { x: 28, y: 70, w: 56, h: 28 },
      { x: 120, y: 38, w: 64, h: 28 },
      { x: 120, y: 110, w: 64, h: 28 },
      { x: 220, y: 74, w: 72, h: 28 },
      { x: 320, y: 46, w: 56, h: 28 },
      { x: 320, y: 118, w: 56, h: 28 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [3, 5],
    ],
  },
  {
    nodes: [
      { x: 40, y: 40, w: 52, h: 26 },
      { x: 40, y: 100, w: 52, h: 26 },
      { x: 150, y: 70, w: 70, h: 28 },
      { x: 260, y: 36, w: 58, h: 26 },
      { x: 260, y: 108, w: 58, h: 26 },
      { x: 340, y: 70, w: 44, h: 26 },
    ],
    edges: [
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
      [3, 5],
      [4, 5],
    ],
  },
  {
    nodes: [
      { x: 24, y: 80, w: 48, h: 26 },
      { x: 100, y: 32, w: 60, h: 26 },
      { x: 100, y: 128, w: 60, h: 26 },
      { x: 196, y: 80, w: 68, h: 28 },
      { x: 300, y: 80, w: 80, h: 28 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
    ],
  },
  {
    nodes: [
      { x: 36, y: 28, w: 54, h: 26 },
      { x: 140, y: 28, w: 54, h: 26 },
      { x: 244, y: 28, w: 54, h: 26 },
      { x: 88, y: 88, w: 64, h: 28 },
      { x: 196, y: 88, w: 64, h: 28 },
      { x: 140, y: 148, w: 72, h: 28 },
    ],
    edges: [
      [0, 3],
      [1, 3],
      [1, 4],
      [2, 4],
      [3, 5],
      [4, 5],
    ],
  },
  {
    nodes: [
      { x: 30, y: 90, w: 50, h: 26 },
      { x: 110, y: 50, w: 58, h: 26 },
      { x: 110, y: 130, w: 58, h: 26 },
      { x: 200, y: 90, w: 50, h: 26 },
      { x: 270, y: 50, w: 58, h: 26 },
      { x: 270, y: 130, w: 58, h: 26 },
      { x: 350, y: 90, w: 42, h: 26 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [3, 5],
      [4, 6],
      [5, 6],
    ],
  },
  {
    nodes: [
      { x: 48, y: 36, w: 70, h: 28 },
      { x: 48, y: 92, w: 70, h: 28 },
      { x: 48, y: 148, w: 70, h: 28 },
      { x: 180, y: 92, w: 80, h: 28 },
      { x: 310, y: 92, w: 64, h: 28 },
    ],
    edges: [
      [0, 3],
      [1, 3],
      [2, 3],
      [3, 4],
    ],
  },
  {
    nodes: [
      { x: 160, y: 24, w: 80, h: 28 },
      { x: 40, y: 90, w: 58, h: 26 },
      { x: 160, y: 90, w: 80, h: 28 },
      { x: 300, y: 90, w: 58, h: 26 },
      { x: 160, y: 156, w: 80, h: 28 },
    ],
    edges: [
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
  },
  {
    nodes: [
      { x: 24, y: 40, w: 52, h: 26 },
      { x: 100, y: 40, w: 52, h: 26 },
      { x: 176, y: 88, w: 68, h: 28 },
      { x: 280, y: 40, w: 52, h: 26 },
      { x: 280, y: 140, w: 52, h: 26 },
      { x: 352, y: 88, w: 40, h: 26 },
    ],
    edges: [
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
      [3, 5],
      [4, 5],
    ],
  },
];

function center(n: { x: number; y: number; w: number; h: number }) {
  return { cx: n.x + n.w / 2, cy: n.y + n.h / 2 };
}

function pathBetween(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
) {
  const from = center(a);
  const to = center(b);
  const dx = Math.max(40, Math.abs(to.cx - from.cx) * 0.45);
  return `M ${from.cx} ${from.cy} C ${from.cx + dx} ${from.cy}, ${to.cx - dx} ${to.cy}, ${to.cx} ${to.cy}`;
}

export function NodeCanvas({
  variant,
  className,
}: {
  variant: number;
  className?: string;
}) {
  const layout = layouts[variant % layouts.length]!;

  return (
    <svg
      viewBox="0 0 420 200"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="420" height="200" fill="currentColor" opacity="0.04" />
      {layout.edges.map(([from, to], i) => {
        const a = layout.nodes[from];
        const b = layout.nodes[to];
        if (!a || !b) return null;
        return (
          <path
            key={`e-${i}`}
            d={pathBetween(a, b)}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            opacity="0.55"
          />
        );
      })}
      {layout.nodes.map((n, i) => (
        <g key={`n-${i}`}>
          <rect
            x={n.x}
            y={n.y}
            width={n.w}
            height={n.h}
            rx="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            opacity="0.9"
          />
          <circle
            cx={n.x + 10}
            cy={n.y + n.h / 2}
            r="3"
            fill="currentColor"
            opacity="0.7"
          />
        </g>
      ))}
    </svg>
  );
}
