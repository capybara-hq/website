import type { RefObject } from "react";
import { Icon } from "../icons";
import type { Translate } from "./helpers";

export function AgentMapModal({
  title,
  checks,
  node,
  heading,
  copyClose,
  mapCloseRef,
  onClose,
  onToggleNode,
  t,
}: {
  title: string;
  checks: ReadonlyArray<readonly [string, string]>;
  node: number | null;
  heading: string;
  copyClose: string;
  mapCloseRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onToggleNode: (index: number) => void;
  t: Translate;
}) {
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: backdrop click dismisses modal; Escape key and close button handle keyboard dismissal
    // biome-ignore lint/a11y/useKeyWithClickEvents: keyboard dismissal is handled by the window Escape listener and the dialog close button
    <div
      className="map-shade"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="task-map" role="dialog" aria-label={heading}>
        <div className="map-title">
          <b>{heading}</b>
          <button type="button" ref={mapCloseRef} aria-label={copyClose} onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>
        <p>{t("2 个子智能体 · 点击节点查看详情", "2 subagents · Select a node for details")}</p>
        <div className="map-root">
          <b>{title}</b>
          <small>Grant · {t("主智能体", "Main agent")}</small>
        </div>
        {checks.map(([name, result], i) => (
          <div className="map-child" key={name}>
            <button type="button" aria-expanded={node === i} onClick={() => onToggleNode(i)}>
              <span>{name}</span>
              <small>{t("已完成", "Done")}</small>
              <Icon name={node === i ? "chevron" : "chevron-right"} />
            </button>
            {node === i && <p>{result}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
