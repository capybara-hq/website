"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { journey } from "@/content/journey";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const last = 8;
const shots = ["review", "map", "skills"];
const names = ["Grant", "Claude Code", "Codex"];
type Translate = (zh: string, en: string) => string;
function script(t: Translate, local: boolean) {
  return local
    ? [
        [
          t("拆成两个会话", "Split the work"),
          t(
            "Claude Code 在你的 Mac 上接到需求，交给 Codex 实现导出，请 Grant 准备验收。",
            "Claude Code on your Mac asks Codex to build the export and Grant to prepare acceptance tests.",
          ),
        ],
        [
          t("在会话间补充要求", "Send a follow-up"),
          t(
            "临时想起要保留发票号的前导零？Claude 把要求发给 Codex。点父会话可以回到原始需求。",
            "A new requirement comes in. Claude relays it to Codex. Follow the parent link back to the original request.",
          ),
        ],
        [
          t("汇报到同一个地方", "Collect the results"),
          t(
            "Codex 交付代码，Grant 回报测试结果。回到 Claude 的主会话，查看改了什么、验证了什么。",
            "Codex delivers the code. Grant reports the test results. Claude collects both in the original conversation.",
          ),
        ],
      ]
    : [
        [
          t("一句话发起审核", "Start the review"),
          t(
            "把报销单发给 Grant。一个子智能体比对各城市的住宿标准，另一个核对三张发票。",
            "Send the claims to Grant. One agent checks city limits while another verifies the three receipts.",
          ),
        ],
        [
          t("打开表格核对差额", "Inspect the workbook"),
          t(
            "两笔超标，共 ¥1,040。点开会话里的 Excel 文件，在预览面板逐行核对，不用下载。",
            "Two claims exceed the limits by ¥1,040 in total. Open the Excel file to check the figures without downloading it.",
          ),
        ],
        [
          t("把例外交给同事", "Hand off exceptions"),
          t(
            "Grant 在项目里创建复核任务。财务同事确认后，处理意见和负责人都留在任务里。",
            "Grant creates a project task. Finance records the decision along with the person responsible.",
          ),
        ],
      ];
}

function Mark({ id }: { id: number }) {
  if (id === 0) return <LogoMark width={18} height={14} />;
  return id === 1 ? (
    <svg width="16" height="16" viewBox="0 0 40 40" aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${30 * i} 20 20)`}
          d="M18 21L17 2L21 1L22 20Z"
          fill="#ed8765"
        />
      ))}
    </svg>
  ) : (
    <span className="codex">
      <Icon name="terminal" />
    </span>
  );
}

export function Tour() {
  const { lang } = useSite();
  const t: Translate = (zh, en) => (lang === "zh" ? zh : en);
  const copy = journey[lang];
  const [local, setLocal] = useState(false);
  const [frame, setFrame] = useState(0);
  const [paused, setPaused] = useState(true);
  const [visible, setVisible] = useState(false);
  const [peerTop, setPeerTop] = useState(0);
  const [peerIndex, setPeerIndex] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [shot, setShot] = useState(0);
  const [expanded, setExpanded] = useState("");
  const [mapOpen, setMapOpen] = useState(false);
  const [node, setNode] = useState<number | null>(null);
  const mapButton = useRef<HTMLButtonElement>(null);
  const mapClose = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (mapOpen) mapClose.current?.focus({ preventScroll: true });
  }, [mapOpen]);
  function closeMap() {
    setMapOpen(false);
    requestAnimationFrame(() =>
      mapButton.current?.focus({ preventScroll: true }),
    );
  }
  const checks = [
    [
      t("检查三张发票是否齐全", "Verify all three receipts"),
      t(
        "三张发票齐全，金额与报销单一致。",
        "All three receipts match the claimed amounts.",
      ),
    ],
    [
      t("按城市核对住宿标准", "Compare hotel rates with city limits"),
      t(
        "上海超出 ¥580，北京超出 ¥460。深圳未超标。",
        "Shanghai is ¥580 over and Beijing ¥460 over. Shenzhen is within policy.",
      ),
    ],
  ];
  const viewer = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const steps = script(t, local);
  const group = local
    ? Math.floor(frame / 3)
    : frame < 3
      ? 0
      : frame < 5
        ? 1
        : 2;
  const playing = !paused && visible && frame < last;
  const src = "/workspace/" + shots[shot] + "-" + lang + ".png";
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPaused(motion.matches);
    function sync() {
      if (motion.matches) setPaused(true);
    }
    motion.addEventListener("change", sync);
    const observer = new IntersectionObserver(
      ([e]) => setVisible(e.intersectionRatio >= 0.45),
      { threshold: 0.45 },
    );
    observer.observe(player.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => setFrame((f) => Math.min(last, f + 1)),
      frame === 0 ? 2600 : 3600,
    );
    return () => clearTimeout(timer);
  }, [playing, frame, local]);
  function seek(next: number, play = false) {
    setMapOpen(false);
    setDrawer(false);
    setPeerIndex(null);
    setExpanded("");
    setPaused(!play);
    setFrame(next);
  }
  function switchStory(value: boolean) {
    if (value === local) return;
    setLocal(value);
    seek(0, !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function openShots(index: number) {
    setMapOpen(false);
    setPaused(true);
    setShot(index);
    viewer.current?.showModal();
  }
  const action = frame === last ? "replay" : playing ? "pause" : "play";
  const control =
    frame === last
      ? t("重播", "Replay")
      : playing
        ? t("暂停", "Pause")
        : t("播放", "Play");
  const sessions: ReadonlyArray<readonly [string, number, number]> = local
    ? ([
        [t("报销导出", "Expense export"), 1, 0],
        [t("实现 Excel 导出", "Excel export"), 2, 4],
        [t("验证导出结果", "Export tests"), 0, 6],
      ] as const)
    : ([[t("差旅报销审核", "Travel claims"), 0, 0]] as const);
  const current = local
    ? frame === 4 || frame === 5
      ? 1
      : frame === 6
        ? 2
        : 0
    : 0;
  const [title, agent] = sessions[current];
  const file = t("差旅审核.xlsx", "Claims.xlsx");
  const task = t("复核两笔超标住宿费", "Review two hotel claims");
  const parent = local ? peer(0, 2) : null;
  function tool(key: string, label: string, detail: string, link?: number) {
    return (
      <div className="tool" key={key + label}>
        <button
          aria-expanded={expanded === label}
          onClick={() => {
            setPaused(true);
            setExpanded(expanded === label ? "" : label);
          }}
        >
          <i />
          <code>{key}</code>
          <span>{label}</span>
          <Icon name="chevron" />
        </button>
        {expanded === label && (
          <div className="tool-detail">
            {detail}{" "}
            {link !== undefined && (
              <button onClick={() => seek(link)}>
                {t("查看会话", "Open chat")} ↗
              </button>
            )}
          </div>
        )}
      </div>
    );
  }
  function bubble(body: ReactNode) {
    return <div className="bubble">{body}</div>;
  }
  function attachment() {
    return (
      <button className="doc-link" onClick={() => seek(4)}>
        <Icon name="file" />
        {file}
        <small>12 KB</small>
        <Icon name="external" />
      </button>
    );
  }
  const request = t(
    "给报销列表加一个 Excel 导出，做完帮我验收。",
    "Add Excel export to the claims list and test it.",
  );
  const follow = t(
    "发票号要保留前导零。",
    "Keep leading zeros in invoice numbers.",
  );
  const report = t(
    "24 项测试全部通过，00128 导出后仍是 00128。",
    "24 tests passed. Invoice 00128 still reads 00128.",
  );
  const review = (
    <>
      {bubble(
        t(
          "按各城市住宿标准核对报销，看看发票齐不齐。",
          "Check lodging limits by city and verify the receipts.",
        ),
      )}
      <p>
        {t(
          "我会分开核对住宿标准和发票，再汇总差额。",
          "I’ll check the limits and receipts separately, then total the differences.",
        )}
      </p>
      {frame >= 1 &&
        tool(
          "Agent",
          t("核对城市住宿标准", "Check city limits"),
          t(
            "上海 ¥800，北京 ¥800，深圳 ¥650。",
            "Shanghai ¥800, Beijing ¥800, Shenzhen ¥650.",
          ),
        )}
      {frame >= 2 &&
        tool(
          "Agent",
          t("检查三张发票", "Verify three receipts"),
          t(
            "3 张发票齐全，金额与报销单一致。",
            "All three receipts match the claims.",
          ),
        )}
      {frame >= 2 && (
        <button
          ref={mapButton}
          className="w-link"
          aria-haspopup="dialog"
          aria-expanded={mapOpen}
          onClick={() => {
            setPaused(true);
            setNode(null);
            setMapOpen(true);
          }}
        >
          <Icon name="branch" />
          {t("查看智能体图", "View agent map")}
        </button>
      )}
      {frame >= 3 && (
        <>
          <p>
            <b>
              {t(
                "两笔需复核，合计超标 ¥1,040。",
                "Two claims exceed the limits by ¥1,040.",
              )}
            </b>
            <br />
            {t(
              "上海超出 ¥580，北京超出 ¥460。深圳符合标准。",
              "Shanghai is ¥580 over and Beijing ¥460 over. Shenzhen is within policy.",
            )}
          </p>
          {attachment()}
        </>
      )}
    </>
  );
  const handoff = (
    <>
      {bubble(
        t(
          "请财务同事复核这两笔，附上审核明细。",
          "Ask Finance to review both exceptions. Include the workbook.",
        ),
      )}
      {attachment()}
      {frame >= 6 && (
        <button className="doc-link" onClick={() => seek(7)}>
          <Icon name="kanban" />
          FIN-24 · {task}
          <Icon name="chevron-right" />
        </button>
      )}
      {frame === 7 && (
        <p>
          {t(
            "已交给林晓复核，任务里附上了审核表。",
            "Lin is reviewing the claims with the workbook attached.",
          )}
        </p>
      )}
      {frame === 8 && (
        <>
          <div className="decision">
            <b>{t("林晓 · 财务", "Lin · Finance")}</b>
            <p>
              {t(
                "深圳按标准报销。上海和北京两笔请先补充超标说明。",
                "Approve Shenzhen. Request explanations for Shanghai and Beijing.",
              )}
            </p>
          </div>
          <button className="w-link" onClick={() => openShots(2)}>
            <Icon name="box" />
            {t("查看团队技能库", "Explore shared skills")} ↗
          </button>
        </>
      )}
    </>
  );
  const coding = !local ? null : current === 0 ? (
    <>
      {frame < 7 && bubble(request)}
      {frame < 7 && (
        <p>
          {t(
            "我来协调。Codex 负责写代码，Grant 验证导出的文件。",
            "I’ll coordinate. Codex will build the export and Grant will check the workbook.",
          )}
        </p>
      )}
      {frame >= 1 &&
        frame < 7 &&
        tool(
          "peer_start",
          "Codex · " + sessions[1][0],
          t(
            "新增导出按钮，按当前筛选条件导出。",
            "Export only the filtered rows.",
          ),
          4,
        )}
      {frame >= 2 &&
        frame < 7 &&
        tool(
          "peer_start",
          "Grant · " + sessions[2][0],
          t(
            "检查列顺序、金额与发票号。",
            "Check column order, amounts and invoice numbers.",
          ),
          6,
        )}
      {frame === 3 && (
        <>
          {bubble(follow)}
          {tool("peer_send", "Codex", follow, 4)}
        </>
      )}
      {frame >= 7 && (
        <>
          <p>
            <b>{t("两个会话都已回报", "Both sessions reported back")}</b>
          </p>
          {bubble(
            <>
              {peer(1, 5)}
              <br />
              {t(
                "已交付 export.ts，发票号按文本写入。",
                "Delivered export.ts with text invoice IDs.",
              )}
            </>,
          )}
          {bubble(
            <>
              {peer(2, 6)}
              <br />
              {report}
            </>,
          )}
          {frame === 8 && (
            <>
              <p>
                {t(
                  "已支持按筛选结果导出 Excel，验收通过。",
                  "Filtered Excel export is ready. All checks passed.",
                )}
              </p>
              <button className="doc-link" onClick={() => seek(6)}>
                <Icon name="file" />
                export.test.ts <small>24 / 24</small>
                <Icon name="external" />
              </button>
            </>
          )}
        </>
      )}
    </>
  ) : (
    <>
      {bubble(
        <>
          {parent}
          <br />
          {current === 1
            ? t("实现导出，保留当前筛选条件。", "Export the filtered claims.")
            : t(
                "验证导出的工作簿和发票号。",
                "Verify the workbook and invoice numbers.",
              )}
        </>,
      )}
      {current === 1 ? (
        <>
          <div className="decision">
            <b>Claude Code · peer_send</b>
            <p>{follow}</p>
          </div>
          {tool(
            "Edit",
            "export.ts",
            t("把发票号列改为文本格式。", "Format invoice numbers as text."),
          )}
          {frame === 5 && (
            <>
              <div className="diff">
                <code>− Number(row.invoiceId)</code>
                <code>+ String(row.invoiceId)</code>
              </div>
              {tool(
                "peer_report",
                "Claude Code",
                t("导出已完成。", "Export implemented."),
                7,
              )}
            </>
          )}
        </>
      ) : (
        <>
          {tool("Test", "export.test.ts", report)}
          <p className="passed">
            <Icon name="check" />
            {report}
          </p>
          {tool("peer_report", "Claude Code", report, 7)}
        </>
      )}
    </>
  );
  function peer(index: number, destination: number) {
    const [label, id] = sessions[index];
    const show = (trigger: HTMLElement) => {
      setPaused(true);
      const top =
        trigger.getBoundingClientRect().bottom -
        (player.current?.getBoundingClientRect().top ?? 0);
      setPeerTop(Math.min(260, top - 1));
      setPeerIndex(index);
    };
    const card = peerIndex === index;
    return (
      <span
        className="peer"
        onMouseEnter={(e) => {
          if (
            window.matchMedia("(hover:hover)").matches &&
            (player.current?.clientWidth ?? 0) > 640
          )
            show(e.currentTarget);
        }}
        onMouseLeave={() => {
          if ((player.current?.clientWidth ?? 0) > 640) setPeerIndex(null);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setPeerIndex(null);
        }}
      >
        <button
          className="token"
          aria-expanded={card}
          onClick={(e) => show(e.currentTarget)}
        >
          <Mark id={id} />
          {names[id]} · {label}
          <Icon name="chevron-right" />
        </button>
        {card && (
          <>
            <button
              className="veil"
              aria-label={copy.close}
              onClick={() => setPeerIndex(null)}
            />
            <span
              className="peer-card"
              style={{ "--anchor": peerTop + "px" } as React.CSSProperties}
            >
              <b>
                <Mark id={id} />
                {names[id]}
                <button
                  aria-label={copy.close}
                  onClick={() => setPeerIndex(null)}
                >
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
                  : t(
                      "子会话 · 由当前会话发起",
                      "Child · Started by this chat",
                    )}
              </span>
              <span className="passed">
                ●{" "}
                {index === 0
                  ? t("进行中", "Running")
                  : t("已完成", "Completed")}
              </span>
              <button className="w-link" onClick={() => seek(destination)}>
                {t("打开会话", "Open conversation")} <Icon name="arrow-right" />
              </button>
            </span>
          </>
        )}
      </span>
    );
  }
  const sheet = !local && frame === 4;
  const project = !local && frame === 7;
  const panel = sheet || project;
  const panelTitle = sheet ? file : t("项目协作", "Projects");
  return (
    <section
      className="wrap tour section"
      id="workspace"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (mapOpen) closeMap();
          setDrawer(false);
          setPeerIndex(null);
        }
      }}
    >
      <div className="tour-head">
        <p className="eyebrow">{copy.workspace}</p>
        <div className="story-picker">
          {[false, true].map((v, i) => (
            <button
              key={i}
              aria-pressed={local === v}
              onClick={() => switchStory(v)}
            >
              <Icon name={v ? "terminal" : "users"} />
              {v
                ? t("本地智能体协作", "Local agents")
                : t("团队协作", "Team workflow")}
            </button>
          ))}
        </div>
      </div>
      <h2 className="section-title">
        {local
          ? t(
              "从一条需求到验收，三个智能体接力",
              "Three agents take a feature from request to test",
            )
          : t(
              "一次差旅审核，两个智能体分头核对",
              "One expense review, two agents at work",
            )}
      </h2>
      <div className="tour-grid">
        <div className="stops">
          {steps.map(([name, body], i) => (
            <button
              key={i}
              aria-pressed={group === i}
              onClick={() => seek([2, 4, 7][i])}
            >
              <span>0{i + 1}</span>
              <b>{name}</b>
              <small>{body}</small>
            </button>
          ))}
          {!local && (
            <button className="shots-link" onClick={() => openShots(0)}>
              {t("查看真实产品截图", "View product screenshots")} ↗
            </button>
          )}
        </div>
        <figure>
          <div className="demo studio" data-playing={playing} ref={player}>
            <div className="desk" data-panel={panel}>
              {drawer && (
                <button
                  className="desk-shade"
                  aria-label={copy.close}
                  onClick={() => setDrawer(false)}
                />
              )}
              <aside inert={mapOpen} data-open={drawer}>
                <div className="word">
                  <LogoMark width={20} height={15} /> CAPYBARA
                  <Icon name="search" />
                  <Icon name="inbox" />
                </div>
                <b className="org">
                  <span>C</span>Capybara
                  <Icon name="updown" />
                </b>
                <div>
                  <Icon name="plus" />
                  {t("新会话", "New chat")}
                </div>
                <div>
                  <Icon name="agent" />
                  {t("智能体", "Agents")}
                </div>
                <div>
                  <Icon name="automations" />
                  {t("自动化", "Automations")}
                </div>
                {!local && (
                  <button onClick={() => seek(7)}>
                    <Icon name="kanban" />
                    {t("项目协作", "Projects")}
                  </button>
                )}
                <small>{t("会话", "Conversations")}</small>
                {sessions.map(([label, id, dest], i) =>
                  i > frame ? null : (
                    <div className="session" key={label}>
                      <b>
                        <Mark id={id} />
                        {names[id]}
                        <Icon name="chevron" />
                      </b>
                      <button
                        aria-pressed={current === i}
                        onClick={() =>
                          seek(
                            i === 0
                              ? local
                                ? frame >= 7
                                  ? 8
                                  : Math.min(frame, 3)
                                : 3
                              : dest,
                          )
                        }
                      >
                        {label}
                        {local && frame < 7 && <i />}
                      </button>
                    </div>
                  ),
                )}
                <div className="account">
                  <span>A</span>Alex Chen
                  <Icon name="gear" />
                </div>
              </aside>
              <div className="room" inert={mapOpen}>
                <div className="crumb">
                  <button
                    className="toggle-side"
                    aria-label={t("会话列表", "Conversations")}
                    onClick={() => {
                      setPaused(true);
                      setPeerIndex(null);
                      setDrawer(!drawer);
                    }}
                  >
                    <Icon name="sidebar" />
                  </button>
                  <Mark id={agent} />
                  {names[agent]} <span>/</span> <strong>{title}</strong>
                  {local && agent !== 0 && <small>MacBook Pro</small>}
                </div>
                <div
                  className="transcript"
                  key={
                    local +
                    "-" +
                    current +
                    "-" +
                    (frame >= 7) +
                    "-" +
                    (!local && frame >= 5)
                  }
                >
                  {local ? coding : frame >= 5 ? handoff : review}
                </div>
                <div className="compose">
                  <span>{t("继续对话…", "Send a message…")}</span>
                  <div>
                    <Icon name="plus" />
                    {agent === 1
                      ? "Claude Sonnet"
                      : agent === 2
                        ? "Codex"
                        : "DeepSeek"}
                    <Icon name="chevron" />
                    <Icon name="send" />
                  </div>
                </div>
              </div>
              {panel && (
                <div className="inspector" inert={mapOpen} key={panelTitle}>
                  <b>
                    <Icon name={sheet ? "file" : "kanban"} />
                    {panelTitle}
                    <button
                      aria-label={copy.close}
                      onClick={() => seek(sheet ? 3 : 6)}
                    >
                      <Icon name="x" />
                    </button>
                  </b>
                  {sheet ? (
                    <>
                      <small>{t("文件预览", "File preview")} · XLSX</small>
                      <table>
                        <thead>
                          <tr>
                            {[
                              t("城市", "City"),
                              t("住宿费", "Cost"),
                              t("标准", "Limit"),
                              t("超标", "Over"),
                            ].map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            [t("上海", "Shanghai"), "1,380", "800", "580"],
                            [t("北京", "Beijing"), "1,260", "800", "460"],
                            [t("深圳", "Shenzhen"), "620", "650", "—"],
                            [t("合计", "Total"), "3,260", "2,250", "1,040"],
                          ].map((row, i) => (
                            <tr key={i}>
                              {row.map((cell, j) => (
                                <td key={j}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <small>{t("差旅明细 · 人民币", "Claims · CNY")}</small>
                      <button className="w-link" onClick={() => seek(5, true)}>
                        {t("请财务复核", "Ask Finance to review")}{" "}
                        <Icon name="arrow-right" />
                      </button>
                    </>
                  ) : (
                    <>
                      <small>FIN-24 · {t("任务", "Task")}</small>
                      <h3>{task}</h3>
                      <p>{t("负责人　林晓 · 财务", "Owner　Lin · Finance")}</p>
                      <p>{t("状态　　等待确认", "Status　Awaiting review")}</p>
                      <div className="decision">
                        <b>Grant</b>
                        <p>
                          {t(
                            "请确认上海、北京两笔费用是否需要补充说明。",
                            "Do both claims need an explanation?",
                          )}
                        </p>
                      </div>
                      {attachment()}
                      <button className="w-link" onClick={() => seek(8)}>
                        {t("查看林晓的回复", "Read Lin’s reply")}{" "}
                        <Icon name="arrow-right" />
                      </button>
                    </>
                  )}
                </div>
              )}
              {mapOpen && (
                <div
                  className="map-shade"
                  onClick={(e) => {
                    if (e.target === e.currentTarget) closeMap();
                  }}
                >
                  <div
                    className="task-map"
                    role="dialog"
                    aria-label={copy.shots[1]}
                  >
                    <div className="map-title">
                      <b>{copy.shots[1]}</b>
                      <button
                        ref={mapClose}
                        aria-label={copy.close}
                        onClick={closeMap}
                      >
                        <Icon name="x" />
                      </button>
                    </div>
                    <p>
                      {t(
                        "2 个子智能体 · 点击节点查看详情",
                        "2 subagents · Select a node for details",
                      )}
                    </p>
                    <div className="map-root">
                      <b>{title}</b>
                      <small>Grant · {t("主智能体", "Main agent")}</small>
                    </div>
                    {checks.map(([name, result], i) => (
                      <div className="map-child" key={i}>
                        <button
                          aria-expanded={node === i}
                          onClick={() => setNode(node === i ? null : i)}
                        >
                          <span>{name}</span>
                          <small>{t("已完成", "Done")}</small>
                          <Icon
                            name={node === i ? "chevron" : "chevron-right"}
                          />
                        </button>
                        {node === i && <p>{result}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="player">
              <button
                aria-label={control}
                title={control}
                onClick={() => seek(frame === last ? 0 : frame, !playing)}
              >
                <Icon name={action} />
              </button>
              <div className="timeline">
                {Array.from({ length: last + 1 }, (_, i) => (
                  <button
                    key={i}
                    aria-label={
                      steps[!local && i === 5 ? 2 : Math.floor(i / 3)][0] +
                      " · " +
                      (i + 1)
                    }
                    aria-current={frame === i ? "step" : undefined}
                    data-filled={frame >= i}
                    data-split={i === 3 || i === (local ? 6 : 5)}
                    onClick={() => seek(i)}
                  />
                ))}
              </div>
              <output>0{frame + 1} / 09</output>
              <button
                aria-label={t("上一步", "Previous")}
                disabled={!frame}
                onClick={() => seek(frame - 1)}
              >
                <Icon name="chevron-right" />
              </button>
              <button
                aria-label={t("下一步", "Next")}
                disabled={frame === last}
                onClick={() => seek(frame + 1)}
              >
                <Icon name="chevron-right" />
              </button>
            </div>
          </div>
          <figcaption>
            {local
              ? t(
                  "协作概念演示 · 示例会话",
                  "Collaboration concept · Sample chats",
                )
              : t("交互演示 · 示例数据", "Interactive demo · Sample data")}
            <button onClick={() => seek(0, true)}>
              <Icon name="replay" />
              {t("从头播放", "Restart")}
            </button>
          </figcaption>
        </figure>
      </div>
      <dialog
        ref={viewer}
        aria-label={copy.caption}
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
      >
        <div>
          {copy.shots.map((name, i) => (
            <button
              key={i}
              aria-pressed={shot === i}
              onClick={() => setShot(i)}
            >
              {name}
            </button>
          ))}
          <button
            aria-label={copy.close}
            onClick={() => viewer.current?.close()}
          >
            ×
          </button>
        </div>
        <img src={src} loading="lazy" alt={copy.shots[shot]} />
      </dialog>
    </section>
  );
}
