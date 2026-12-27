import type { CSSProperties, RefObject } from "react";
import { Icon } from "../icons";
import { NAMES, type SessionEntry, type Translate } from "./helpers";
import { Mark } from "./Mark";

export function PeerToken({
  index,
  destination,
  session,
  open,
  peerTop,
  playerRef,
  copyClose,
  t,
  onOpen,
  onClose,
  onSeek,
}: {
  index: number;
  destination: number;
  session: SessionEntry;
  open: boolean;
  peerTop: number;
  playerRef: RefObject<HTMLDivElement | null>;
  copyClose: string;
  t: Translate;
  onOpen: (top: number) => void;
  onClose: () => void;
  onSeek: (next: number, play?: boolean) => void;
}) {
  const [label, id] = session;
  const show = (trigger: HTMLElement) => {
    const top =
      trigger.getBoundingClientRect().bottom -
      (playerRef.current?.getBoundingClientRect().top ?? 0);
    onOpen(Math.min(260, top - 1));
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: hover/focus container around the interactive token button and popover card
    <span
      className="peer"
      onMouseEnter={(e) => {
        if (
          window.matchMedia("(hover:hover)").matches &&
          (playerRef.current?.clientWidth ?? 0) > 640
        ) {
          show(e.currentTarget);
        }
      }}
      onMouseLeave={() => {
        if ((playerRef.current?.clientWidth ?? 0) > 640) onClose();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onClose();
      }}
    >
      <button
        type="button"
        className="token"
        aria-expanded={open}
        onClick={(e) => show(e.currentTarget)}
      >
        <Mark id={id} />
        {NAMES[id]} · {label}
        <Icon name="chevron-right" />
      </button>
      {open && (
        <>
          <button type="button" className="veil" aria-label={copyClose} onClick={onClose} />
          <span className="peer-card" style={{ "--anchor": `${peerTop}px` } as CSSProperties}>
            <b>
              <Mark id={id} />
              {NAMES[id]}
              <button type="button" aria-label={copyClose} onClick={onClose}>
                <Icon name="x" />
              </button>
            </b>
            <span>
              {id === 0
                ? t("Capybara 智能体", "Capybara agent")
                : t("本地智能体 · MacBook Pro", "Local agent · MacBook Pro")}
            </span>
            <span>
              {index === 0
                ? t("父会话 · 由此会话发起", "Parent · Started this chat")
                : t("子会话 · 由当前会话发起", "Child · Started by this chat")}
            </span>
            <span className="passed">
              ● {index === 0 ? t("进行中", "Running") : t("已完成", "Completed")}
            </span>
            <button type="button" className="w-link" onClick={() => onSeek(destination)}>
              {t("打开会话", "Open conversation")} <Icon name="arrow-right" />
            </button>
          </span>
        </>
      )}
    </span>
  );
}
