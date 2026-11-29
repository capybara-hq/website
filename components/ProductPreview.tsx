"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const MOMENTS = [
  { time: 0, scene: "draft" },
  { time: 650, scene: "think" },
  { time: 1800, scene: "read" },
  { time: 3150, scene: "write" },
  { time: 4700, scene: "attach" },
  { time: 5350, scene: "point" },
  { time: 6200, scene: "preview" },
  { time: 8800, scene: "approve" },
  { time: 10700, scene: "upload" },
  { time: 12300, scene: "sent" },
] as const;

const MONTHLY_AMOUNTS = [
  { revenue: 92400, expenses: 61700 },
  { revenue: 103200, expenses: 68400 },
  { revenue: 112800, expenses: 73900 },
];
const TOTAL = MONTHLY_AMOUNTS.reduce(
  (sum, row) => ({ revenue: sum.revenue + row.revenue, expenses: sum.expenses + row.expenses }),
  { revenue: 0, expenses: 0 },
);

export function ProductPreview() {
  const { lang, t } = useSite();
  const { walkthrough: demo } = t.workspace;
  const elapsed = useRef(0);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const lastFrame = MOMENTS.length - 1;
  const scene = MOMENTS[frame].scene;
  const sent = scene === "sent";
  const showFile = frame >= 4;
  const showPreview = frame >= 6;
  const uploading = scene === "upload";
  const confirming = scene === "approve";
  const number = new Intl.NumberFormat(lang === "zh" ? "zh-CN" : "en-US");

  useEffect(() => {
    if (!playing) return;
    let previous = performance.now();
    let animation: number;

    function tick(now: number) {
      elapsed.current += Math.max(0, Math.min(now - previous, 100));
      previous = now;
      const nextFrame = MOMENTS.findLastIndex(({ time }) => time <= elapsed.current);
      setFrame(nextFrame);
      if (nextFrame === lastFrame) {
        setPlaying(false);
        return;
      }
      animation = requestAnimationFrame(tick);
    }

    animation = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animation);
  }, [lastFrame, playing]);

  function replay() {
    elapsed.current = 0;
    setFrame(0);
    setPlaying(true);
  }

  const tools = [
    { scene: "think", icon: "spark", ...demo.think },
    { scene: "read", icon: "db", ...demo.read },
    { scene: "write", icon: "box", ...demo.write },
  ] as const;

  return (
    <div className="walkthrough" data-playing={playing}>
      <div className="walkthrough-toolbar" role="group" aria-label={demo.controls}>
        <button className="walkthrough-play" type="button" onClick={() => sent ? replay() : setPlaying(!playing)}>
          <Icon name={playing ? "pause" : "play"} />
          {playing ? demo.pause : demo.play}
        </button>
        <button className="walkthrough-replay" type="button" onClick={replay}>
          <Icon name="replay" />
          {demo.replay}
        </button>
      </div>

      <div className="demo-workspace" data-preview={showPreview}>
        <div className="demo-conversation" role="region" aria-label={demo.agent}>
          <div className="demo-pane-heading">
            <LogoMark width={24} height={17} />
            <span>Capybara</span><span className="demo-divider" aria-hidden="true">/</span>
            <h3>{demo.agent}</h3>
          </div>
          <div className="demo-panel">
            {frame > 0 && <p className="demo-message">{demo.request}</p>}
            {frame > 0 && (
              <div className="demo-run">
                <p className="demo-run-label" role="status">
                  {sent ? <Icon name="check" /> : <span className="demo-spinner" aria-hidden="true" />}
                  {sent ? demo.sent : confirming ? demo.waiting : demo.running}
                </p>
                <ol className="demo-log">
                  {tools.slice(0, frame).map((tool) => (
                    <li key={tool.scene} data-busy={scene === tool.scene}>
                      <span className="demo-log-mark" aria-hidden="true">
                        <Icon name={tool.icon} />
                      </span>
                      <div><strong>{tool.label}</strong><p>{tool.detail}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {showFile && (
              <div className="demo-attachment" data-selected={showPreview}>
                <span className="demo-file-badge" aria-hidden="true">XLSX</span>
                <span><strong>{demo.file}</strong><small>{demo.attachment}</small></span>
                <Icon name="arrow" />
                {(scene === "point" || scene === "preview") && (
                  <svg className="demo-pointer" data-clicked={showPreview} viewBox="0 0 28 28" aria-hidden="true">
                    <path d="M4 3 25 15l-10 2-5 8Z" />
                  </svg>
                )}
              </div>
            )}
            {confirming && (
              <div className="demo-approval">
                <Icon name="shield" />
                <span>{demo.approval}</span>
                <span className="demo-approve" aria-hidden="true">
                  {demo.allow}
                  <svg className="demo-approve-pointer demo-pointer" viewBox="0 0 28 28">
                    <path d="M4 3 25 15l-10 2-5 8Z" />
                  </svg>
                </span>
              </div>
            )}
            {(uploading || sent) && (
              <div className="demo-delivery" data-sent={sent}>
                <img src="/logos/slack.svg" width={16} height={16} alt="" />
                <div><strong>Slack</strong><p>{sent ? demo.delivered : demo.upload}</p></div>
                {sent ? <Icon name="check" /> : <span className="demo-spinner" aria-hidden="true" />}
              </div>
            )}
            <div className="demo-composer" data-draft={frame === 0} aria-hidden="true">
              <span>{frame === 0 ? demo.request : demo.composer}</span>
              <span className="demo-composer-send"><Icon name="send" /></span>
            </div>
          </div>
        </div>

        {showPreview && (
          <div className="demo-preview" role="region" aria-label={demo.preview.title}>
            <div className="demo-pane-heading">
              <h3>{demo.preview.title}</h3>
              <span className="demo-preview-close" aria-hidden="true"><Icon name="x" /></span>
            </div>
            <div className="demo-workbook">
              <div className="demo-workbook-title">
                <span className="demo-file-badge" aria-hidden="true">XLSX</span>
                <strong>{demo.file}</strong>
              </div>
              <table className="demo-sheet" aria-label={demo.preview.sheet}>
                <thead>
                  <tr className="demo-columns" aria-hidden="true">
                    <td />{["A", "B", "C", "D"].map((letter) => <td key={letter}>{letter}</td>)}
                  </tr>
                  <tr>
                    <td className="demo-row-number" aria-hidden="true">1</td>
                    {demo.preview.headers.map((column) => <th key={column} scope="col">{column}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[...MONTHLY_AMOUNTS, TOTAL].map(({ revenue, expenses }, index) => (
                    <tr key={index} className={index === MONTHLY_AMOUNTS.length ? "demo-sheet-total" : undefined}>
                      <td className="demo-row-number" aria-hidden="true">{index + 2}</td>
                      <th scope="row">{demo.preview.rows[index]}</th>
                      <td>{number.format(revenue)}</td>
                      <td>{number.format(expenses)}</td>
                      <td>{number.format(revenue - expenses)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="demo-sheet-footer"><span>{demo.preview.sheet}</span><span>USD</span></div>
            </div>
          </div>
        )}
      </div>
      <p className="walkthrough-note">{demo.note}</p>
    </div>
  );
}
