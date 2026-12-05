import { activePlugins, PLUGINS, type PluginId, type StepId } from "@/lib/timeline";
import { Icon } from "../icons";

const ICONS: Record<PluginId, string> = {
  anthropic: "cpu",
  "connector-openapi": "plug",
  "skills-core": "spark",
  "device-docker": "box",
  lark: "chat",
};

/** The plugins the demo uses, outside the frame; each lights up while its step plays. */
export function PluginStrip({ label, step }: { label: string; step: StepId }) {
  const on = activePlugins(step);
  return (
    <ul className="plugin-strip" aria-label={label}>
      {PLUGINS.map((id) => (
        <li key={id} data-on={on.includes(id)}>
          <Icon name={ICONS[id]} />
          {id}
        </li>
      ))}
    </ul>
  );
}
