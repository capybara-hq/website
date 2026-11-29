"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const SCENES = ["setup", "fix", "browser", "progress"] as const;
const DEVICES = ["MacBook Pro", "Linux workstation"] as const;
const SCENE_DURATION = 3800;
const CHECK_DURATION = 1200;

export function ProductPreview() {
  const { t } = useSite();
  const { walkthrough: demo } = t.workspace;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [device, setDevice] = useState<string>(DEVICES[0]);
  const [useProject, setUseProject] = useState(true);
  const [comparison, setComparison] = useState<"checking" | "before" | "after">("checking");
  const [posted, setPosted] = useState(false);
  const last = SCENES.length - 1;
  const scene = SCENES[active];
  const showFix = comparison === "after";

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (active === last) setPlaying(false);
      else setActive(active + 1);
    }, SCENE_DURATION);
    return () => window.clearTimeout(timer);
  }, [active, last, playing]);

  useEffect(() => {
    if (scene !== "browser" || comparison !== "checking") return;
    const timer = window.setTimeout(() => setComparison("after"), CHECK_DURATION);
    return () => window.clearTimeout(timer);
  }, [scene, comparison]);

  function goTo(index: number) {
    setPlaying(false);
    if (index !== active) setComparison("checking");
    setActive(index);
  }

  function togglePlayback() {
    if (!playing && active === last) {
      setActive(0);
      setComparison("checking");
      setPosted(false);
    }
    setPlaying(!playing);
  }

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
        <aside className="demo-context" aria-label={demo.contextLabel}>
          <div className="demo-brand">
            <LogoMark width={25} height={18} />
            <strong>Capybara</strong>
          </div>
          <dl>
            <dt>{demo.device}</dt>
            <dd><Icon name="laptop" />{device}</dd>
            <dt>{demo.project}</dt>
            <dd><Icon name="box" />{useProject ? demo.projectName : demo.noProject}</dd>
            <dt>{demo.issueSource}</dt>
            <dd><Icon name="github" />{demo.issueId}</dd>
          </dl>
        </aside>
        <div className="demo-panel" key={scene}>
          <div className="demo-issue">
            <span>{demo.issueId}</span>
            <h3>{demo.issue}</h3>
          </div>
          {scene === "setup" && (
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
                  <select
                    value={useProject ? "projects" : "none"}
                    onChange={(event) => {
                      setPlaying(false);
                      setUseProject(event.target.value === "projects");
                      setPosted(false);
                    }}
                  >
                    <option value="projects">{demo.projectOption}</option>
                    <option value="none">{demo.noProject}</option>
                  </select>
                </label>
              </div>
              <button className="demo-action" type="button" onClick={() => goTo(1)}>{demo.setup.run}<Icon name="arrow" /></button>
            </>
          )}
          {scene === "fix" && (
            <>
              <ul className="demo-log">
                <li><Icon name="github" />{demo.fix.read}</li>
                <li><Icon name="laptop" />{demo.fix.change}</li>
              </ul>
              <pre className="demo-diff"><code><span className="diff-old">{"-  min-width: 560px;\n"}</span><span className="diff-new">+  min-width: 0;</span></code></pre>
              <button className="demo-action" type="button" onClick={() => goTo(2)}>{demo.fix.verify}<Icon name="arrow" /></button>
            </>
          )}
          {scene === "browser" && (
            <>
              <ul className="demo-log">
                <li><Icon name="monitor" />{demo.browser.opened}</li>
                <li><Icon name="check" />{demo.browser.checked}</li>
              </ul>
              <div className="demo-browser">
                <div className="demo-browser-bar">
                  <code>http://localhost:3000/contact</code>
                  <div role="group" aria-label={demo.browser.comparison}>
                    <button type="button" aria-pressed={!showFix} onClick={() => { setPlaying(false); setComparison("before"); }}>{demo.browser.before}</button>
                    <button type="button" aria-pressed={showFix} onClick={() => { setPlaying(false); setComparison("after"); }}>{demo.browser.after}</button>
                  </div>
                </div>
                <div className="demo-browser-body" data-fixed={showFix}>
                  <div className="demo-page" aria-hidden="true">
                    <strong>{demo.browser.formTitle}</strong>
                    <span>{demo.browser.email}</span>
                    <span>{demo.browser.send}</span>
                  </div>
                </div>
                <p className="demo-metric" role="status">{showFix ? demo.browser.passed : demo.browser.failed}</p>
              </div>
              <button className="demo-action" type="button" onClick={() => goTo(3)}>{demo.browser.next}<Icon name="arrow" /></button>
            </>
          )}
          {scene === "progress" && (
            <>
              <div className="demo-progress">
                <p className="demo-progress-title"><Icon name={useProject ? "box" : "check"} />{useProject ? demo.progress.project : demo.progress.summary}</p>
                <p>{demo.progress.result}</p>
                <p role="status">{posted ? useProject ? demo.progress.posted : demo.progress.saved : demo.progress.draft}</p>
              </div>
              {!posted && (
                <button className="demo-action" type="button" onClick={() => { setPlaying(false); setPosted(true); }}>
                  {useProject ? demo.progress.post : demo.progress.keep}<Icon name="check" />
                </button>
              )}
            </>
          )}
        </div>
      </div>
      <p className="walkthrough-note">{demo.note}</p>
    </div>
  );
}
