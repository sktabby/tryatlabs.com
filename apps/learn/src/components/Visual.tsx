import type { Visual as VisualData } from '../data/types';

// ---------------------------------------------------------------------------
// Simple, hand-drawn SVG diagrams for the planets that ask for a visual. Pure
// SVG so they stay crisp and lightweight. Switch on `visual.kind`.
// ---------------------------------------------------------------------------

const ACCENT = '#c084fc';
const ACCENT_SOFT = '#a855f7';
const GRID = 'rgba(255,255,255,0.12)';
const TEXT = '#cbd5e1';

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 200" className="w-full max-w-md" role="img">
      {children}
    </svg>
  );
}

function TrainTestSplit() {
  return (
    <Frame>
      <text x="10" y="30" fill={TEXT} fontSize="12">
        Full dataset
      </text>
      <rect x="10" y="45" width="220" height="46" rx="6" fill={ACCENT_SOFT} opacity="0.85" />
      <rect x="234" y="45" width="76" height="46" rx="6" fill="#334155" />
      <text x="120" y="73" fill="#fff" fontSize="13" textAnchor="middle" fontWeight="600">
        Train · 80%
      </text>
      <text x="272" y="73" fill="#e2e8f0" fontSize="12" textAnchor="middle">
        Test 20%
      </text>
      <text x="120" y="120" fill={TEXT} fontSize="11" textAnchor="middle">
        model learns here
      </text>
      <text x="272" y="120" fill={TEXT} fontSize="11" textAnchor="middle">
        evaluate here
      </text>
      <path d="M120 128 L120 140" stroke={GRID} />
      <path d="M272 128 L272 140" stroke={GRID} />
    </Frame>
  );
}

function FeaturesLabels() {
  const cols = ['Size', 'Beds', 'Age'];
  const rows = [
    ['85', '2', '10', '320k'],
    ['120', '3', '5', '450k'],
    ['60', '1', '25', '210k'],
  ];
  return (
    <Frame>
      {/* header */}
      {cols.map((c, i) => (
        <g key={c}>
          <rect x={10 + i * 64} y="20" width="60" height="26" rx="4" fill={ACCENT_SOFT} opacity="0.35" />
          <text x={40 + i * 64} y="37" fill="#fff" fontSize="11" textAnchor="middle">
            {c}
          </text>
        </g>
      ))}
      <rect x={10 + 3 * 64} y="20" width="60" height="26" rx="4" fill="#ca8a04" opacity="0.45" />
      <text x={40 + 3 * 64} y="37" fill="#fde68a" fontSize="11" textAnchor="middle">
        Price
      </text>
      {/* rows */}
      {rows.map((r, ri) =>
        r.map((v, ci) => (
          <text
            key={`${ri}-${ci}`}
            x={40 + ci * 64}
            y={68 + ri * 26}
            fill={ci === 3 ? '#fde68a' : TEXT}
            fontSize="12"
            textAnchor="middle"
          >
            {v}
          </text>
        ))
      )}
      <text x={40 + 64} y="170" fill={ACCENT} fontSize="11" textAnchor="middle">
        ↑ features (inputs)
      </text>
      <text x={40 + 3 * 64} y="170" fill="#fde68a" fontSize="11" textAnchor="middle">
        ↑ label
      </text>
    </Frame>
  );
}

function CostParabola() {
  return (
    <Frame>
      <line x1="30" y1="170" x2="310" y2="170" stroke={GRID} />
      <line x1="30" y1="20" x2="30" y2="170" stroke={GRID} />
      <text x="170" y="192" fill={TEXT} fontSize="11" textAnchor="middle">
        weight (w)
      </text>
      <text x="14" y="95" fill={TEXT} fontSize="11" textAnchor="middle" transform="rotate(-90 14 95)">
        cost
      </text>
      <path d="M40 30 Q170 240 300 30" fill="none" stroke={ACCENT} strokeWidth="2.5" />
      <circle cx="170" cy="151" r="5" fill="#fde68a" />
      <text x="170" y="140" fill="#fde68a" fontSize="11" textAnchor="middle">
        minimum cost
      </text>
    </Frame>
  );
}

function GradientDescent() {
  // points stepping down the right arm toward the minimum
  const steps = [
    [286, 52],
    [250, 96],
    [220, 126],
    [196, 143],
    [178, 150],
  ];
  return (
    <Frame>
      <line x1="30" y1="170" x2="310" y2="170" stroke={GRID} />
      <path d="M40 30 Q170 240 300 30" fill="none" stroke={ACCENT} strokeWidth="2.5" />
      {steps.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill={i === steps.length - 1 ? '#fde68a' : '#f0abfc'} />
          {i > 0 && (
            <path
              d={`M${steps[i - 1][0]} ${steps[i - 1][1]} L${x} ${y}`}
              stroke="#f0abfc"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              opacity="0.7"
            />
          )}
        </g>
      ))}
      <text x="170" y="140" fill="#fde68a" fontSize="11" textAnchor="middle">
        minimum
      </text>
      <text x="250" y="80" fill={TEXT} fontSize="11">
        steps ↓
      </text>
    </Frame>
  );
}

function RegressionLine() {
  const pts = [
    [55, 150],
    [90, 132],
    [120, 128],
    [150, 108],
    [180, 96],
    [210, 84],
    [245, 66],
    [280, 52],
  ];
  return (
    <Frame>
      <line x1="30" y1="170" x2="310" y2="170" stroke={GRID} />
      <line x1="30" y1="20" x2="30" y2="170" stroke={GRID} />
      <text x="180" y="192" fill={TEXT} fontSize="11" textAnchor="middle">
        size →
      </text>
      <text x="14" y="95" fill={TEXT} fontSize="11" textAnchor="middle" transform="rotate(-90 14 95)">
        price
      </text>
      <line x1="45" y1="158" x2="295" y2="46" stroke="#fde68a" strokeWidth="2.5" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={ACCENT} />
      ))}
      <text x="250" y="150" fill="#fde68a" fontSize="11">
        best-fit line
      </text>
    </Frame>
  );
}

export function Visual({ visual }: { visual: VisualData }) {
  let diagram: React.ReactNode = null;
  switch (visual.kind) {
    case 'train-test-split':
      diagram = <TrainTestSplit />;
      break;
    case 'features-labels':
      diagram = <FeaturesLabels />;
      break;
    case 'cost-parabola':
      diagram = <CostParabola />;
      break;
    case 'gradient-descent':
      diagram = <GradientDescent />;
      break;
    case 'regression-line':
      diagram = <RegressionLine />;
      break;
  }

  return (
    <figure className="my-2 flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.03] p-4">
      {diagram}
      <figcaption className="mt-3 text-center text-sm text-slate-400">{visual.caption}</figcaption>
    </figure>
  );
}
