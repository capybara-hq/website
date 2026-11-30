import type { ReactNode } from "react";
import type { Dict } from "@/content/types";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";

export function DemoSidebar({ shell, draft = false, extensionMenu }: {
  shell: Dict["workspace"]["walkthrough"]["shell"];
  draft?: boolean;
  extensionMenu?: ReactNode;
}) {
  const navigation = [
    ["plus", shell.newChat],
    ["agent", shell.agents],
    ["spark", shell.skills],
    ["automations", shell.automations],
  ];

  return (
    <aside className="demo-sidebar" aria-hidden={extensionMenu ? undefined : true}>
      <div className="demo-brand"><LogoMark width={24} height={17} /><strong>CAPYBARA</strong><Icon name="sidebar" /></div>
      <div className="demo-org"><span>C</span><strong>Capybara</strong><Icon name="chevron" /></div>
      <ul className="demo-nav">
        {navigation.map(([icon, label]) => (
          <li key={icon} data-active={draft && icon === "plus"}><Icon name={icon} />{label}</li>
        ))}
        {extensionMenu}
        <li><Icon name="plug" />{shell.projects}</li>
        <li><Icon name="more" />{shell.more}</li>
      </ul>
      <ul className="demo-history">
        {!draft && !extensionMenu && <li data-active="true">{shell.session}<Icon name="more" /></li>}
        {shell.history.map((chat) => <li key={chat}>{chat}</li>)}
      </ul>
      <div className="demo-account">
        <div><Icon name="shield" />{shell.admin}</div>
        <div><span className="demo-profile">A</span>Alex<span className="demo-theme"><Icon name="sun" /><Icon name="moon" /></span></div>
      </div>
    </aside>
  );
}
