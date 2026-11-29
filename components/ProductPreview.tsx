"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const SCENES = ["setup", "fix", "browser", "progress"] as const;
const DEVICES = ["MacBook Pro", "Linux workstation"] as const;
const SCENE_DURATION = 3800;
const STEP_DURATION = 1200;

export function ProductPreview() {
  const { t } = useSite();
  const { walkthrough: demo } = t.workspace;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [device, setDevice] = useState<string>(DEVICES[0]);
  const [useProject, setUseProject] = useState(true);
  const [stepFinished, setStepFinished] = useState(false);
  const [browserView, setBrowserView] = useState<"follow" | "before" | "after">("follow");
  const [posted, setPosted] = useState(false);
  const last = SCENES.length - 1;
  const scene = SCENES[active];
  const running = (scene === "fix" || scene === "browser") && !stepFinished;
  const verified = scene === "progress" || (scene === "browser" && stepFinished);
  const showFix = browserView === "after" || (browserView === "follow" && verified);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (active === last) {
        setPlaying(false);
      } else {
        setStepFinished(false);
        setBrowserView("follow");
        setActive(active + 1);
      }
    }, SCENE_DURATION);
    return () => window.clearTimeout(timer);
  }, [active, last, playing]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStepFinished(true), STEP_DURATION);
    return () => window.clearTimeout(timer);
  }, [scene, running]);

  function goTo(index: number) {
    setPlaying(false);
    if (index === active) return;
    setStepFinished(false);
    setBrowserView("follow");
    setActive(index);
  }

  function togglePlayback() {
    if (!playing && active === last) {
      setActive(0);
      setStepFinished(false);
      setBrowserView("follow");
      setPosted(false);
    }
    setPlaying(!playing);
  }

  const timeline = [
    { id: "think", icon: "spark", title: demo.fix.thought, detail: demo.fix.plan, visible: active > 0, busy: scene === "fix" && running },
    { id: "issue", icon: "github", title: demo.fix.read, detail: demo.issueId, visible: active > 0, busy: false },
    { id: "patch", icon: "laptop", title: demo.fix.change, detail: "contact.css", visible: active > 1 || (scene === "fix" && stepFinished), busy: false },
    { id: "browser", icon: "monitor", title: demo.browser.opened, detail: "browser_navigate · browser_viewport", visible: active > 1, busy: scene === "browser" && running },
    { id: "verify", icon: "check", title: demo.browser.checked, detail: "browser_snapshot", visible: verified, busy: false },
  ];

  return (
    <div className="walkthrough">
      <div className="walkthrough-toolbar">
        <div className="walkthrough-steps" role="group" aria-label={demo.label}>
          {demo.steps.map((step, index) => (
            <button key={SCENES[index]} type="button" aria-pressed={active === index} onClick={() => goTo(index)}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{step}
            </button>
          ))}
        </div>
        <button className="walkthrough-play" type="button" onClick={togglePlayback}>
          {playing ? demo.pause : active === last ? demo.restart : demo.play}
        </button>
      </div>
      <div className="demo-workspace">
        <div className="demo-conversation" role="region" aria-label={demo.contextLabel}>
          <div className="demo-pane-heading">
            <LogoMark width={24} height={17} />
            <span>Capybara</span><span className="demo-divider" aria-hidden="true">/</span>
            <h3>{demo.contextLabel}</h3>
          </div>
          <div className="demo-panel">
            <div className="demo-message">
              <span><Icon name="github" />{demo.issueId}</span>
              <p>{demo.issue}</p>
            </div>
            {scene === "setup" ? (
              <>
                <p className="demo-description">{demo.setup.description}</p>
                <div className="demo-fields">
                  <label>
                    {demo.device}
                    <select value={device} onChange={(event) => {
                      setPlaying(false);
                      setDevice(event.target.value);
                      setPosted(false);
                    }}>
                      {DEVICES.map((name) => <option key={name}>{name}</option>)}
                    </select>
                  </label>
                  <label>
                    {demo.project}
                    <select value={useProject ? "projects" : "none"} onChange={(event) => {
                      setPlaying(false);
                      setUseProject(event.target.value === "projects");
                      setPosted(false);
                    }}>
                      <option value="projects">{demo.projectOption}</option>
                      <option value="none">{demo.noProject}</option>
                    </select>
                  </label>
                </div>
              </>
            ) : (
              <div className="demo-run">
                <div className="demo-run-label" role="status">
                  {running ? <span className="demo-spinner" aria-hidden="true" /> : <Icon name="check" />}
                  {running ? demo.running : demo.steps[active]}
                </div>
                <ol className="demo-log" aria-label={demo.label}>
                  {timeline.filter((entry) => entry.visible).map((entry) => (
                    <li key={entry.id} data-busy={entry.busy}>
                      <span className="demo-log-mark" aria-hidden="true">{entry.busy ? <span className="demo-spinner" /> : <Icon name={entry.icon} />}</span>
                      <div><strong>{entry.title}</strong><p>{entry.detail}</p></div>
                    </li>
                  ))}
                </ol>
                {scene === "fix" && stepFinished && (
                  <pre className="demo-diff"><code><span className="diff-old">{"-  min-width: 560px;\n"}</span><span className="diff-new">+  min-width: 0;</span></code></pre>
                )}
              </div>
            )}
            {scene === "progress" && (
              <div className="demo-progress">
                <p className="demo-progress-title"><Icon name={useProject ? "box" : "check"} />{useProject ? demo.progress.project : demo.progress.summary}</p>
                <p>{demo.progress.result}</p>
                <p role="status">{posted ? useProject ? demo.progress.posted : demo.progress.saved : demo.progress.draft}</p>
              </div>
            )}
            <div className="demo-composer">
              {scene !== "setup" && <p className="demo-run-context"><Icon name="laptop" />{device}<span aria-hidden="true">·</span>{useProject ? demo.projectName : demo.noProject}</p>}
              {scene === "setup" && <button className="demo-action" type="button" onClick={() => goTo(1)}>{demo.setup.run}<Icon name="send" /></button>}
              {scene === "fix" && <button className="demo-action" type="button" disabled={running} onClick={() => goTo(2)}>{demo.fix.verify}<Icon name="arrow" /></button>}
              {scene === "browser" && <button className="demo-action" type="button" disabled={running} onClick={() => goTo(3)}>{demo.browser.next}<Icon name="arrow" /></button>}
              {scene === "progress" && !posted && (
                <button className="demo-action" type="button" onClick={() => { setPlaying(false); setPosted(true); }}>
                  {useProject ? demo.progress.post : demo.progress.keep}<Icon name="check" />
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="demo-browser" role="region" aria-label={demo.browser.title}>
          <div className="demo-pane-heading">
            <Icon name="monitor" />
            <h3>{demo.browser.title}</h3>
          </div>
          <div className="demo-browser-bar">
            <code>localhost:3000/contact</code>
            <span>375 px</span>
          </div>
          <div className="demo-browser-state">
            <span>{scene === "browser" && running ? demo.browser.checking : verified ? demo.browser.checkedStatus : demo.browser.preview}</span>
            <div role="group" aria-label={demo.browser.comparison}>
              <button type="button" aria-pressed={!showFix} onClick={() => { setPlaying(false); setBrowserView("before"); }}>{demo.browser.before}</button>
              <button type="button" aria-pressed={showFix} onClick={() => { setPlaying(false); setBrowserView("after"); }}>{demo.browser.after}</button>
            </div>
          </div>
          <div className="demo-browser-canvas">
            <div className="demo-browser-body" data-fixed={showFix}>
              <div className="demo-page" aria-hidden="true">
                <strong>{demo.browser.formTitle}</strong>
                <span>{demo.browser.email}</span>
                <span>{demo.browser.send}</span>
              </div>
            </div>
            <p className="demo-metric" data-passed={showFix} role="status">
              <Icon name={showFix ? "check" : "box"} />{showFix ? demo.browser.passed : demo.browser.failed}
            </p>
          </div>
        </div>
      </div>
      <p className="walkthrough-note">{demo.note}</p>
    </div>
  );
}
