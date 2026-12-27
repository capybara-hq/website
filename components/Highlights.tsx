"use client";

import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const SPOKES: [string, number, number][] = [
  ["db", 18, 26],
  ["chat", 74, 20],
  ["key", 84, 62],
  ["cloud", 64, 86],
  ["server", 18, 78],
  ["cpu", 46, 17],
];
const CHART = [92, 86, 80, 66, 58, 40, 30, 12];

function PrivateVisual({
  copy,
}: {
  copy: { infra: string; racks: readonly string[]; external: string };
}) {
  return (
    <div className="hl-vis grid-bg">
      <div className="hl-infra">
        <span className="hl-infra-label">
          <Icon name="lock" />
          {copy.infra}
        </span>
        <div className="hl-racks">
          {copy.racks.map((rack, i) => (
            <div className="hl-rack" key={rack}>
              <span className="hl-led" />
              {rack}
              {i === 0 && <span className="hl-count">×3</span>}
            </div>
          ))}
        </div>
      </div>
      <span className="hl-gate">
        <Icon name="shield" />
      </span>
      <span className="hl-wire" />
      <div className="hl-out">
        <span className="tile">
          <Icon name="globe" />
        </span>
        {copy.external}
      </div>
    </div>
  );
}

function FdeVisual({ nodes }: { nodes: readonly string[] }) {
  return (
    <div className="hl-vis grid-bg">
      <svg className="hl-spokes" width="100%" height="100%" aria-hidden="true">
        {SPOKES.map(([icon, x, y]) => (
          <line key={icon} x1={`${x}%`} y1={`${y}%`} x2="50%" y2="52%" />
        ))}
      </svg>
      {SPOKES.map(([icon, x, y], i) => (
        <div className="hl-node" key={icon} style={{ left: `${x}%`, top: `${y}%` }}>
          <span className="tile">
            <Icon name={icon} />
          </span>
          {nodes[i]}
        </div>
      ))}
      <div className="hl-hub">
        <LogoMark width={34} height={24} />
      </div>
    </div>
  );
}

function EvolveVisual({
  copy,
}: {
  copy: { org: string; rows: readonly (readonly [string, string])[] };
}) {
  const points = CHART.map(
    (y, i) => `${(i / (CHART.length - 1)) * 310},${(y * 0.7).toFixed(1)}`,
  ).join(" ");
  const [old, fresh] = copy.rows;
  return (
    <div className="hl-vis grid-bg hl-evolve">
      <div className="hl-evolve-head">
        <span>{copy.org}</span>
        <span>
          <b>38</b>
          <em>+1</em>
        </span>
      </div>
      <svg className="hl-chart" viewBox="0 0 310 70" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hl-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="hl-area-top" />
            <stop offset="1" className="hl-area-bottom" />
          </linearGradient>
        </defs>
        <polygon points={`0,70 ${points} 310,70`} fill="url(#hl-area)" />
        <polyline points={points} />
      </svg>
      <div className="hl-skill">
        <Icon name="check" />
        {old[0]}
        <span>{old[1]}</span>
      </div>
      <div className="hl-skill new">
        <Icon name="plus" />
        {fresh[0]}
        <span>{fresh[1]}</span>
      </div>
    </div>
  );
}

/** Section 3: the three reasons, each a visual first and one line. */
export function Highlights() {
  const { t } = useSite();
  const h = t.highlights;
  const visuals = [
    <PrivateVisual key="p" copy={h.deploy} />,
    <FdeVisual key="f" nodes={h.fde.nodes} />,
    <EvolveVisual key="e" copy={h.evolve} />,
  ];
  return (
    <section className="section" id="highlights" aria-labelledby="highlights-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{h.eyebrow}</p>
          <h2 className="section-title" id="highlights-title">
            {h.title}
          </h2>
          <p className="section-line">{h.line}</p>
        </div>
        <div className="hl-grid">
          {h.cards.map((card, i) => (
            <article className="card hl-card" key={card.title}>
              {visuals[i]}
              <div className="hl-body">
                <h3>{card.title}</h3>
                <p>{card.line}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
