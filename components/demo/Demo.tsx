"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Icon } from "../icons";
import { useSite } from "../site";
import { DemoChat } from "./DemoChat";
import { DemoPanel } from "./DemoPanel";
import { DemoSidebar } from "./DemoSidebar";
import { PluginStrip } from "./PluginStrip";
import { usePlayback } from "./usePlayback";

/** Section 2: a 1:1 replica of the Capybara workspace playing the skill-authoring run. */
export function Demo() {
  const { t } = useSite();
  const copy = t.demo;
  const ref = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const { step, playing, play, pause, replay } = usePlayback(ref);
  const [scale, setScale] = useState<number | null>(null);

  // The frame keeps its desktop layout on a fixed canvas and scales down to fit narrow widths.
  // Before hydration (and without JS) styles/demo.css gives a stepped scale that never overflows.
  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const fitStage = () => {
      const width = canvas.current?.offsetWidth ?? 1;
      setScale(Math.min(1, stage.clientWidth / width));
    };
    fitStage();
    const observer = new ResizeObserver(fitStage);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="demo-section" id="demo" aria-label={copy.label}>
      <div className="demo-glow" aria-hidden="true" />
      <div className="wrap">
        <div
          className="demo-stage"
          ref={ref}
          style={scale === null ? undefined : ({ "--demo-scale": scale } as CSSProperties)}
        >
          <div className="demo" ref={canvas} aria-hidden="true">
            <DemoSidebar copy={copy.sidebar} step={step} />
            <div className="d-paper">
              <div className="d-head">
                <b>
                  {copy.title}
                  <Icon name="chevron" />
                </b>
                <span className="d-icons">
                  <span className="d-on">
                    <Icon name="sidebar" />
                  </span>
                  <Icon name="file" />
                  <Icon name="list" />
                  <Icon name="branch" />
                </span>
              </div>
              <div className="d-body">
                <DemoChat copy={copy} step={step} />
                <DemoPanel copy={copy.panel} file={copy.reply.file} step={step} />
              </div>
            </div>
          </div>
        </div>
        <div className="demo-under">
          <PluginStrip label={copy.pluginsLabel} step={step} />
          <fieldset className="demo-controls" aria-label={copy.controls.label}>
            <button
              type="button"
              onClick={playing ? pause : play}
              aria-label={playing ? copy.controls.pause : copy.controls.play}
            >
              <Icon name={playing ? "pause" : "play"} />
            </button>
            <button type="button" onClick={replay} aria-label={copy.controls.replay}>
              <Icon name="replay" />
            </button>
          </fieldset>
        </div>
      </div>
    </section>
  );
}
