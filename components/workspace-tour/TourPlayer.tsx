import { Icon } from "../icons";
import { LAST_FRAME, TIMELINE_FRAMES, type Translate, timelineStepIndex } from "./helpers";

export function TourPlayer({
  frame,
  playing,
  local,
  steps,
  action,
  control,
  onSeek,
  t,
}: {
  frame: number;
  playing: boolean;
  local: boolean;
  steps: ReadonlyArray<readonly [string, string]>;
  action: "replay" | "pause" | "play";
  control: string;
  onSeek: (next: number, play?: boolean) => void;
  t: Translate;
}) {
  return (
    <div className="player">
      <button
        type="button"
        aria-label={control}
        title={control}
        onClick={() => onSeek(frame === LAST_FRAME ? 0 : frame, !playing)}
      >
        <Icon name={action} />
      </button>
      <div className="timeline">
        {TIMELINE_FRAMES.map((stepIndex) => (
          <button
            type="button"
            key={stepIndex}
            aria-label={`${steps[timelineStepIndex(local, stepIndex)][0]} · ${stepIndex + 1}`}
            aria-current={frame === stepIndex ? "step" : undefined}
            data-filled={frame >= stepIndex}
            data-split={stepIndex === 3 || stepIndex === (local ? 6 : 5)}
            onClick={() => onSeek(stepIndex)}
          />
        ))}
      </div>
      <output>0{frame + 1} / 09</output>
      <button
        type="button"
        aria-label={t("上一步", "Previous")}
        disabled={!frame}
        onClick={() => onSeek(frame - 1)}
      >
        <Icon name="chevron-right" />
      </button>
      <button
        type="button"
        aria-label={t("下一步", "Next")}
        disabled={frame === LAST_FRAME}
        onClick={() => onSeek(frame + 1)}
      >
        <Icon name="chevron-right" />
      </button>
    </div>
  );
}
