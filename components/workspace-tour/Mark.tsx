import { Icon } from "../icons";
import { LogoMark } from "../pixel";
import { MARK_ANGLES } from "./helpers";

export function Mark({ id }: { id: number }) {
  if (id === 0) return <LogoMark width={18} height={14} />;
  if (id === 1) {
    return (
      <svg width="16" height="16" viewBox="0 0 40 40" aria-hidden>
        {MARK_ANGLES.map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle} 20 20)`}
            d="M18 21L17 2L21 1L22 20Z"
            fill="#ed8765"
          />
        ))}
      </svg>
    );
  }
  return (
    <span className="codex">
      <Icon name="terminal" />
    </span>
  );
}
