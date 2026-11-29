"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/types";
import { MONTHLY_AMOUNTS, TOTAL } from "@/lib/finance-demo";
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
const LOOP_DURATION = MOMENTS[MOMENTS.length - 1].time + 2500;
const VISIBLE_FRACTION = 0.15;

type Demo = Dict["workspace"]["walkthrough"];

function DemoSidebar({ demo, draft }: { demo: Demo; draft: boolean }) {
  const { shell } = demo;
  const navigation = [
    ["plus", shell.newChat],
    ["agent", shell.agents],
    ["spark", shell.skills],
    ["automations", shell.automations],
    ["plug", shell.projects],
    ["more", shell.more],
  ];

  return (
    <aside className="demo-sidebar" aria-hidden="true">
      <div className="demo-brand"><LogoMark width={24} height={17} /><strong>CAPYBARA</strong><Icon name="sidebar" /></div>
      <div className="demo-org"><span>C</span><strong>Capybara</strong><Icon name="chevron" /></div>
      <ul className="demo-nav">
        {navigation.map(([icon, label]) => (
          <li key={icon} data-active={draft && icon === "plus"}><Icon name={icon} />{label}</li>
        ))}
      </ul>
      <ul className="demo-history">
        {!draft && <li data-active="true">{shell.session}<Icon name="more" /></li>}
        {shell.history.map((chat) => <li key={chat}>{chat}</li>)}
      </ul>
      <div className="demo-account">
        <div><Icon name="shield" />{shell.admin}</div>
        <div><span className="demo-profile">A</span>Alex<span className="demo-theme"><Icon name="sun" /><Icon name="moon" /></span></div>
      </div>
    </aside>
  );
}

function DemoComposer({ demo, draft }: { demo: Demo; draft: boolean }) {
  return (
    <div className="demo-compose-area" aria-hidden="true">
      {draft && (
        <div className="demo-welcome">
          <div className="demo-greeting">
            <LogoMark width={29} height={21} />
            <div><strong>{demo.shell.greeting}</strong><p>{demo.shell.chooseAgent}</p></div>
          </div>
          <span className="demo-agent-chip"><Icon name="agent" />{demo.agent}</span>
        </div>
      )}
      <div className="demo-device">
        <span><Icon name="laptop" />MacBook-Pro.local{draft && <Icon name="chevron" />}</span>
        {draft && <span>{demo.shell.freeMode}<Icon name="chevron" /></span>}
      </div>
      <div className="demo-composer" data-draft={draft}>
        <p>{draft ? demo.request : demo.composer}</p>
        <div className="demo-composer-tools">
          <Icon name="plus" />
          <span className="demo-approval-mode"><Icon name="shield" />{demo.shell.approvalMode}<Icon name="chevron" /></span>
          <span className="demo-model">DeepSeek Flash<Icon name="chevron" /></span>
          <span className="demo-composer-send"><Icon name="send" /></span>
        </div>
      </div>
    </div>
  );
}

export function ProductPreview() {
  const { lang, t } = useSite();
  const { walkthrough: demo } = t.workspace;
  const preview = useRef<HTMLElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const [frame, setFrame] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [playbackPreference, setPlaybackPreference] = useState<boolean | null>(null);
  const wantsPlayback = playbackPreference ?? !reducedMotion;
  const playing = wantsPlayback && visible;
  const scene = MOMENTS[frame].scene;
  const draft = scene === "draft";
  const sent = scene === "sent";
  const showFile = frame >= 4;
  const showPreview = frame >= 6;
  const uploading = scene === "upload";
  const confirming = scene === "approve";
  const number = new Intl.NumberFormat(lang === "zh" ? "zh-CN" : "en-US");

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!preview.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= VISIBLE_FRACTION);
    }, { threshold: VISIBLE_FRACTION });
    observer.observe(preview.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    let previous = performance.now();
    let animation: number;

    function tick(now: number) {
      const delta = Math.max(0, Math.min(now - previous, 100));
      elapsed.current = (elapsed.current + delta) % LOOP_DURATION;
      previous = now;
      const nextFrame = MOMENTS.findLastIndex(({ time }) => time <= elapsed.current);
      setFrame(nextFrame);
      animation = requestAnimationFrame(tick);
    }

    animation = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animation);
  }, [playing]);

  useEffect(() => {
    const thread = transcript.current;
    if (thread) thread.scrollTop = thread.scrollHeight;
  }, [frame]);

  function replay() {
    elapsed.current = 0;
    setFrame(0);
    setPlaybackPreference(true);
  }

  const tools = [
    { scene: "think", icon: "spark", ...demo.think },
    { scene: "read", icon: "db", ...demo.read },
    { scene: "write", icon: "box", ...demo.write },
  ] as const;

  return (
    <figure className="shot walkthrough" ref={preview} data-playing={playing}>
      <figcaption className="shot-caption">
        <span>{t.workspace.title}</span>
        <span className="walkthrough-toolbar" role="group" aria-label={demo.controls}>
          <button type="button" onClick={() => setPlaybackPreference(!wantsPlayback)}>
            <Icon name={wantsPlayback ? "pause" : "play"} />
            {wantsPlayback ? demo.pause : demo.play}
          </button>
          <button type="button" onClick={replay}>
            <Icon name="replay" />
            {demo.replay}
          </button>
        </span>
      </figcaption>

      <div className="demo-workspace" data-preview={showPreview}>
        <DemoSidebar demo={demo} draft={draft} />
        <div className="demo-conversation" role="region" aria-label={draft ? demo.shell.newChat : demo.shell.session}>
          <div className="demo-pane-heading">
            {draft ? <h3>{demo.shell.newChat}</h3> : (
              <>
                <span className="demo-breadcrumb-org">capybara</span><span className="demo-breadcrumb-org" aria-hidden="true">/</span>
                <span className="demo-breadcrumb-agent"><Icon name="agent" />{demo.agent}</span><span aria-hidden="true">/</span>
                <h3>{demo.shell.session}</h3>
                <span className="demo-pane-tools" aria-hidden="true">
                  <Icon name="sidebar" />
                  <span data-active={showPreview}><Icon name="file" /></span>
                  <Icon name="plug" />
                </span>
              </>
            )}
          </div>
          <div className="demo-panel" data-draft={draft}>
            {!draft && (
              <div className="demo-thread" ref={transcript} role="group" tabIndex={0} aria-label={demo.shell.session}>
                <p className="demo-message">{demo.request}</p>
                <div className="demo-run">
                  <p className="demo-run-label">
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
              </div>
            )}
            <DemoComposer demo={demo} draft={draft} />
          </div>
        </div>

        {showPreview && (
          <div className="demo-preview" role="region" aria-label={demo.preview.title}>
            <div className="demo-pane-heading">
              <span className="demo-preview-format" aria-hidden="true">XLSX</span>
              <h3>{demo.file}</h3>
              <span className="demo-file-version" aria-hidden="true">v1</span>
              <span className="demo-pane-tools" aria-hidden="true">
                <Icon name="download" /><Icon name="expand" /><Icon name="x" />
              </span>
            </div>
            <div className="demo-sheet-tabs" aria-hidden="true"><span>{demo.preview.sheet}</span><small>USD</small></div>
            <div className="demo-workbook" role="group" tabIndex={0} aria-label={demo.preview.sheet}>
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
              <div className="demo-sheet-blank" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>
      <div className="walkthrough-note"><p>{t.workspace.lead}</p><span>{demo.note}</span></div>
    </figure>
  );
}
