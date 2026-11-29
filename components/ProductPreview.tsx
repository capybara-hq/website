"use client";

import { useEffect, useState } from "react";
import { useSite } from "./site";

const SCENES = ["assign", "run", "approve", "replay"] as const;
const SCENE_DURATION = 3600;

export function ProductPreview() {
  const { lang, t } = useSite();
  const { walkthrough } = t.workspace;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = SCENES.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (active === last) setPlaying(false);
      else setActive(active + 1);
    }, SCENE_DURATION);
    return () => window.clearTimeout(timer);
  }, [active, last, playing]);

  function togglePlayback() {
    if (!playing && active === last) setActive(0);
    setPlaying(!playing);
  }

  return (
    <div className="walkthrough">
      <div className="walkthrough-toolbar">
        <div className="walkthrough-steps" role="group" aria-label={walkthrough.label}>
          {walkthrough.scenes.map((scene, index) => (
            <button
              key={SCENES[index]}
              type="button"
              aria-pressed={active === index}
              onClick={() => {
                setPlaying(false);
                setActive(index);
              }}
            >
              <span aria-hidden="true">{index + 1}</span>
              {scene.title}
            </button>
          ))}
        </div>
        <button className="walkthrough-play" type="button" onClick={togglePlayback}>
          {playing ? walkthrough.pause : active === last ? walkthrough.restart : walkthrough.play}
        </button>
      </div>
      <div className="walkthrough-screen">
        {SCENES.map((scene, index) => (
          <picture key={scene} data-active={active === index} aria-hidden={active !== index}>
            <source media="(max-width: 560px)" srcSet={`/app/${lang}-${scene}-mobile.webp`} />
            <img
              src={`/app/${lang}-${scene}.webp`}
              alt={walkthrough.scenes[index].image}
              loading="lazy"
              decoding="async"
              width={1300}
              height={790}
            />
          </picture>
        ))}
      </div>
      <p className="walkthrough-note" aria-live={playing ? "off" : "polite"}>
        {walkthrough.scenes[active].description}
      </p>
    </div>
  );
}
