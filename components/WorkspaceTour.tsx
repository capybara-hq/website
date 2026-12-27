"use client";

import { useEffect, useRef, useState } from "react";
import { journey } from "@/content/journey";
import { Icon } from "./icons";
import { useSite } from "./site";
import { AgentMapModal } from "./workspace-tour/AgentMapModal";
import {
  agentModelName,
  currentSessionIndex,
  LAST_FRAME,
  NAMES,
  playbackAction,
  playbackControl,
  reviewChecks,
  SHOTS,
  STOP_TARGETS,
  STORY_MODES,
  script,
  type Translate,
  tourGroup,
  tourSessions,
} from "./workspace-tour/helpers";
import { InspectorPanel } from "./workspace-tour/InspectorPanel";
import { Mark } from "./workspace-tour/Mark";
import { PeerToken } from "./workspace-tour/PeerToken";
import { ScreenshotDialog } from "./workspace-tour/ScreenshotDialog";
import { ToolCall } from "./workspace-tour/ToolCall";
import { TourPlayer } from "./workspace-tour/TourPlayer";
import { TourSidebar } from "./workspace-tour/TourSidebar";
import { TourTranscript } from "./workspace-tour/Transcripts";

export function Tour() {
  const { lang } = useSite();
  const t: Translate = (zh, en) => (lang === "zh" ? zh : en);
  const copy = journey[lang];
  const [local, setLocal] = useState(false);
  const [frame, setFrame] = useState(0);
  const [paused, setPaused] = useState(true);
  const [visible, setVisible] = useState(false);
  const [peerTop, setPeerTop] = useState(0);
  const [peerIndex, setPeerIndex] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [shot, setShot] = useState(0);
  const [expanded, setExpanded] = useState("");
  const [mapOpen, setMapOpen] = useState(false);
  const [node, setNode] = useState<number | null>(null);
  const mapButton = useRef<HTMLButtonElement>(null);
  const mapClose = useRef<HTMLButtonElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mapOpen) mapClose.current?.focus({ preventScroll: true });
  }, [mapOpen]);

  useEffect(() => {
    if (!mapOpen && !drawer && peerIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mapOpen) {
        setMapOpen(false);
        requestAnimationFrame(() => mapButton.current?.focus({ preventScroll: true }));
      }
      setDrawer(false);
      setPeerIndex(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mapOpen, drawer, peerIndex]);

  function closeMap() {
    setMapOpen(false);
    requestAnimationFrame(() => mapButton.current?.focus({ preventScroll: true }));
  }

  const checks = reviewChecks(t);

  const steps = script(t, local);
  const group = tourGroup(local, frame);
  const playing = !paused && visible && frame < LAST_FRAME;
  const src = `/workspace/${SHOTS[shot]}-${lang}.png`;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPaused(motion.matches);
    function sync() {
      if (motion.matches) setPaused(true);
    }
    motion.addEventListener("change", sync);
    const observer = new IntersectionObserver(([e]) => setVisible(e.intersectionRatio >= 0.45), {
      threshold: 0.45,
    });
    if (player.current) observer.observe(player.current);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    void local;
    const timer = setTimeout(
      () => setFrame((f) => Math.min(LAST_FRAME, f + 1)),
      frame === 0 ? 2600 : 3600,
    );
    return () => clearTimeout(timer);
  }, [playing, frame, local]);

  function seek(next: number, play = false) {
    setMapOpen(false);
    setDrawer(false);
    setPeerIndex(null);
    setExpanded("");
    setPaused(!play);
    setFrame(next);
  }

  function switchStory(value: boolean) {
    if (value === local) return;
    setLocal(value);
    seek(0, !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function openShots(index: number) {
    setMapOpen(false);
    setPaused(true);
    setShot(index);
    viewer.current?.showModal();
  }

  const action = playbackAction(frame, playing);
  const control = playbackControl(t, frame, playing);
  const sessions = tourSessions(t, local);
  const current = currentSessionIndex(local, frame);
  const [title, agent] = sessions[current];
  const file = t("差旅审核.xlsx", "Claims.xlsx");
  const task = t("复核两笔超标住宿费", "Review two hotel claims");

  function renderTool(key: string, label: string, detail: string, link?: number) {
    return (
      <ToolCall
        key={key + label}
        toolKey={key}
        label={label}
        detail={detail}
        link={link}
        expanded={expanded === label}
        onToggle={() => {
          setPaused(true);
          setExpanded(expanded === label ? "" : label);
        }}
        onSeek={seek}
        t={t}
      />
    );
  }

  function attachment() {
    return (
      <button type="button" className="doc-link" onClick={() => seek(4)}>
        <Icon name="file" />
        {file}
        <small>12 KB</small>
        <Icon name="external" />
      </button>
    );
  }

  function renderPeer(index: number, destination: number) {
    return (
      <PeerToken
        index={index}
        destination={destination}
        session={sessions[index]}
        open={peerIndex === index}
        peerTop={peerTop}
        playerRef={player}
        copyClose={copy.close}
        t={t}
        onOpen={(top) => {
          setPaused(true);
          setPeerTop(top);
          setPeerIndex(index);
        }}
        onClose={() => setPeerIndex(null)}
        onSeek={seek}
      />
    );
  }

  const sheet = !local && frame === 4;
  const project = !local && frame === 7;
  const panel = sheet || project;
  const panelTitle = sheet ? file : t("项目协作", "Projects");

  return (
    <section className="wrap tour section" id="workspace">
      <div className="tour-head">
        <p className="eyebrow">{copy.workspace}</p>
        <div className="story-picker">
          {STORY_MODES.map((v) => (
            <button
              type="button"
              key={v ? "local" : "team"}
              aria-pressed={local === v}
              onClick={() => switchStory(v)}
            >
              <Icon name={v ? "terminal" : "users"} />
              {v ? t("本地智能体协作", "Local agents") : t("团队协作", "Team workflow")}
            </button>
          ))}
        </div>
      </div>
      <h2 className="section-title">
        {local
          ? t(
              "从一条需求到验收，三个智能体接力",
              "Three agents take a feature from request to test",
            )
          : t("一次差旅审核，两个智能体分头核对", "One expense review, two agents at work")}
      </h2>
      <div className="tour-grid">
        <div className="stops">
          {steps.map(([name, body], i) => (
            <button
              type="button"
              key={name}
              aria-pressed={group === i}
              onClick={() => seek(STOP_TARGETS[i])}
            >
              <span>0{i + 1}</span>
              <b>{name}</b>
              <small>{body}</small>
            </button>
          ))}
          {!local && (
            <button type="button" className="shots-link" onClick={() => openShots(0)}>
              {t("查看真实产品截图", "View product screenshots")} ↗
            </button>
          )}
        </div>
        <figure>
          <div className="demo studio" data-playing={playing} ref={player}>
            <div className="desk" data-panel={panel}>
              {drawer && (
                <button
                  type="button"
                  className="desk-shade"
                  aria-label={copy.close}
                  onClick={() => setDrawer(false)}
                />
              )}
              <TourSidebar
                local={local}
                frame={frame}
                current={current}
                sessions={sessions}
                mapOpen={mapOpen}
                drawer={drawer}
                onSeek={seek}
                t={t}
              />
              <div className="room" inert={mapOpen}>
                <div className="crumb">
                  <button
                    type="button"
                    className="toggle-side"
                    aria-label={t("会话列表", "Conversations")}
                    onClick={() => {
                      setPaused(true);
                      setPeerIndex(null);
                      setDrawer(!drawer);
                    }}
                  >
                    <Icon name="sidebar" />
                  </button>
                  <Mark id={agent} />
                  {NAMES[agent]} <span>/</span> <strong>{title}</strong>
                  {local && agent !== 0 && <small>MacBook Pro</small>}
                </div>
                <div
                  className="transcript"
                  key={`${local}-${current}-${frame >= 7}-${!local && frame >= 5}`}
                >
                  <TourTranscript
                    local={local}
                    frame={frame}
                    current={current}
                    sessions={sessions}
                    task={task}
                    t={t}
                    renderTool={renderTool}
                    renderPeer={renderPeer}
                    attachment={attachment}
                    mapButton={mapButton}
                    mapOpen={mapOpen}
                    onSeek={seek}
                    onOpenShots={openShots}
                    onOpenMap={() => {
                      setPaused(true);
                      setNode(null);
                      setMapOpen(true);
                    }}
                  />
                </div>
                <div className="compose">
                  <span>{t("继续对话…", "Send a message…")}</span>
                  <div>
                    <Icon name="plus" />
                    {agentModelName(agent)}
                    <Icon name="chevron" />
                    <Icon name="send" />
                  </div>
                </div>
              </div>
              {panel && (
                <InspectorPanel
                  sheet={sheet}
                  task={task}
                  panelTitle={panelTitle}
                  copyClose={copy.close}
                  mapOpen={mapOpen}
                  attachment={attachment}
                  onSeek={seek}
                  t={t}
                />
              )}
              {mapOpen && (
                <AgentMapModal
                  title={title}
                  checks={checks}
                  node={node}
                  heading={copy.shots[1]}
                  copyClose={copy.close}
                  mapCloseRef={mapClose}
                  onClose={closeMap}
                  onToggleNode={(index) => setNode(node === index ? null : index)}
                  t={t}
                />
              )}
            </div>
            <TourPlayer
              frame={frame}
              playing={playing}
              local={local}
              steps={steps}
              action={action}
              control={control}
              onSeek={seek}
              t={t}
            />
          </div>
          <figcaption>
            {local
              ? t("协作概念演示 · 示例会话", "Collaboration concept · Sample chats")
              : t("交互演示 · 示例数据", "Interactive demo · Sample data")}
            <button type="button" onClick={() => seek(0, true)}>
              <Icon name="replay" />
              {t("从头播放", "Restart")}
            </button>
          </figcaption>
        </figure>
      </div>
      <ScreenshotDialog
        dialogRef={viewer}
        caption={copy.caption}
        shots={copy.shots}
        shot={shot}
        src={src}
        copyClose={copy.close}
        onSelectShot={setShot}
      />
    </section>
  );
}
