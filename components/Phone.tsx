"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

const durations = [2200, 1800, 1750, 1500, 5500];
const captions = {
  zh: [
    [
      "从手机接续会话",
      "查看导出逻辑",
      "运行导出测试",
      "核对示例发票号",
      "测试通过，发票号完整保留",
    ],
    [
      "从手机发送请求",
      "读取已授权的文件夹",
      "按月份整理发票",
      "生成汇总表",
      "归档完成，收到汇总表",
    ],
  ],
  en: [
    [
      "Resume a chat",
      "Inspect the export code",
      "Run export tests",
      "Verify a sample invoice ID",
      "Tests passed. Leading zeros kept.",
    ],
    [
      "Send a request",
      "Read the approved folder",
      "File invoices by month",
      "Build the workbook",
      "Invoices filed. Workbook ready.",
    ],
  ],
};

export function Phone({ lang, mode }: { lang: "zh" | "en"; mode: number }) {
  const zh = lang === "zh";
  const [frame, setFrame] = useState(4);
  const [restart, setRestart] = useState(0);
  const [paused, setPaused] = useState(true);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const playing = visible && !paused;
  const steps = captions[lang][mode];
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setPaused(motion.matches);
      setFrame(motion.matches ? 4 : 0);
    };
    sync();
    const observer = new IntersectionObserver(
      ([item]) => setVisible(item.intersectionRatio >= 0.3),
      { threshold: 0.3 },
    );
    observer.observe(stage.current!);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => setFrame((frame + 1) % durations.length),
      durations[frame],
    );
    return () => clearTimeout(timer);
  }, [frame, playing, restart]);
  const toggle = playing ? (zh ? "暂停" : "Pause") : zh ? "播放" : "Play";
  return (
    <div className="handset-stage" ref={stage} data-playing={playing}>
      <div className="sun-disc" aria-hidden="true" />
      <svg
        className="cloudscape"
        viewBox="0 0 520 480"
        aria-hidden="true"
        shapeRendering="crispEdges"
      >
        <path d="M14 134h50v-9h32v-10h54v14h32v10H14zM0 145h52v4H0zm341 164h54v-13h49v10h42v8h-145zm116 12h63v4h-63z" />
        <path d="M397 101h5v4h5v5h-5v5h-5v-5h-5v-5h5zM97 345h4v5h5v4h-5v5h-4v-5h-5v-4h5zM433 79h6v6h-6zM68 379h6v6h-6z" />
      </svg>
      <div className="handset">
        <div className="system-line" aria-hidden="true">
          <strong>9:41</strong>
          <i />
          <svg viewBox="0 0 48 12">
            <path
              fill="currentColor"
              d="M0 11V8h2v3zm4 0V6h2v5zm4 0V4h2v7zm4 0V1h2v10zM18 4q6-5 12 0l-6 7Z"
            />
            <rect
              x="33"
              y="2"
              width="14"
              height="8"
              rx="2"
              stroke="currentColor"
              fill="none"
            />
            <rect
              x="35"
              y="4"
              width="10"
              height="4"
              rx="1"
              fill="currentColor"
            />
          </svg>
        </div>
        <div className="phone-screen" role="img" aria-label={steps[frame]}>
          {steps.map((label, i) => (
            <img
              key={i}
              loading="lazy"
              alt=""
              data-step={i}
              data-now={frame === i}
              src={"/phone/" + lang + mode + i + ".png"}
            />
          ))}
          {frame === 0 && <span key={restart} className="touch-mark" />}
        </div>
        <div className="home-line" />
      </div>
      <div className="phone-playback">
        <button
          aria-label={toggle}
          title={toggle}
          onClick={() => setPaused(!paused)}
        >
          <Icon name={playing ? "pause" : "play"} />
        </button>
        <div>
          <span>{steps[frame]}</span>
          <div className="phone-track">
            {steps.map((label, i) => (
              <button
                key={label}
                onClick={() => {
                  setPaused(true);
                  setFrame(i);
                }}
                aria-label={label}
                aria-current={i === frame ? "step" : undefined}
                data-active={i <= frame}
              />
            ))}
          </div>
        </div>
        <button
          aria-label={zh ? "从头播放手机演示" : "Restart phone demo"}
          onClick={() => {
            setPaused(false);
            setFrame(0);
            setRestart((n) => n + 1);
          }}
        >
          <Icon name="replay" />
        </button>
      </div>
    </div>
  );
}
