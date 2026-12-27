import type { RefObject } from "react";

export function ScreenshotDialog({
  dialogRef,
  caption,
  shots,
  shot,
  src,
  copyClose,
  onSelectShot,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  caption: string;
  shots: readonly string[];
  shot: number;
  src: string;
  copyClose: string;
  onSelectShot: (index: number) => void;
}) {
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: native dialog handles Escape key and contains an explicit close button
    <dialog
      ref={dialogRef}
      aria-label={caption}
      onClick={(e) => {
        if (e.target === dialogRef.current) dialogRef.current.close();
      }}
    >
      <div>
        {shots.map((name, i) => (
          <button
            type="button"
            key={name}
            aria-pressed={shot === i}
            onClick={() => onSelectShot(i)}
          >
            {name}
          </button>
        ))}
        <button type="button" aria-label={copyClose} onClick={() => dialogRef.current?.close()}>
          ×
        </button>
      </div>
      <img src={src} loading="lazy" alt={shots[shot]} />
    </dialog>
  );
}
