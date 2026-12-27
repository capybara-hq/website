import type { ReactNode, RefObject } from "react";
import { Icon } from "../icons";
import type { RenderPeer, RenderTool, SessionEntry, Translate } from "./helpers";

export function ReviewTranscript({
  frame,
  t,
  renderTool,
  attachment,
  mapButton,
  mapOpen,
  onOpenMap,
}: {
  frame: number;
  t: Translate;
  renderTool: RenderTool;
  attachment: () => ReactNode;
  mapButton: RefObject<HTMLButtonElement | null>;
  mapOpen: boolean;
  onOpenMap: () => void;
}) {
  return (
    <>
      <div className="bubble">
        {t(
          "按各城市住宿标准核对报销，看看发票齐不齐。",
          "Check lodging limits by city and verify the receipts.",
        )}
      </div>
      <p>
        {t(
          "我会分开核对住宿标准和发票，再汇总差额。",
          "I’ll check the limits and receipts separately, then total the differences.",
        )}
      </p>
      {frame >= 1 &&
        renderTool(
          "Agent",
          t("核对城市住宿标准", "Check city limits"),
          t("上海 ¥800，北京 ¥800，深圳 ¥650。", "Shanghai ¥800, Beijing ¥800, Shenzhen ¥650."),
        )}
      {frame >= 2 &&
        renderTool(
          "Agent",
          t("检查三张发票", "Verify three receipts"),
          t("3 张发票齐全，金额与报销单一致。", "All three receipts match the claims."),
        )}
      {frame >= 2 && (
        <button
          type="button"
          ref={mapButton}
          className="w-link"
          aria-haspopup="dialog"
          aria-expanded={mapOpen}
          onClick={onOpenMap}
        >
          <Icon name="branch" />
          {t("查看智能体图", "View agent map")}
        </button>
      )}
      {frame >= 3 && (
        <>
          <p>
            <b>{t("两笔需复核，合计超标 ¥1,040。", "Two claims exceed the limits by ¥1,040.")}</b>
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
}

export function HandoffTranscript({
  frame,
  t,
  attachment,
  task,
  onSeek,
  onOpenShots,
}: {
  frame: number;
  t: Translate;
  attachment: () => ReactNode;
  task: string;
  onSeek: (next: number, play?: boolean) => void;
  onOpenShots: (index: number) => void;
}) {
  return (
    <>
      <div className="bubble">
        {t(
          "请财务同事复核这两笔，附上审核明细。",
          "Ask Finance to review both exceptions. Include the workbook.",
        )}
      </div>
      {attachment()}
      {frame >= 6 && (
        <button type="button" className="doc-link" onClick={() => onSeek(7)}>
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
          <button type="button" className="w-link" onClick={() => onOpenShots(2)}>
            <Icon name="box" />
            {t("查看团队技能库", "Explore shared skills")} ↗
          </button>
        </>
      )}
    </>
  );
}

export function CodingMainTranscript({
  frame,
  sessions,
  t,
  renderTool,
  renderPeer,
  onSeek,
}: {
  frame: number;
  sessions: readonly SessionEntry[];
  t: Translate;
  renderTool: RenderTool;
  renderPeer: RenderPeer;
  onSeek: (next: number, play?: boolean) => void;
}) {
  const request = t(
    "给报销列表加一个 Excel 导出，做完帮我验收。",
    "Add Excel export to the claims list and test it.",
  );
  const follow = t("发票号要保留前导零。", "Keep leading zeros in invoice numbers.");
  const report = t(
    "24 项测试全部通过，00128 导出后仍是 00128。",
    "24 tests passed. Invoice 00128 still reads 00128.",
  );
  return (
    <>
      {frame < 7 && <div className="bubble">{request}</div>}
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
        renderTool(
          "peer_start",
          `Codex · ${sessions[1][0]}`,
          t("新增导出按钮，按当前筛选条件导出。", "Export only the filtered rows."),
          4,
        )}
      {frame >= 2 &&
        frame < 7 &&
        renderTool(
          "peer_start",
          `Grant · ${sessions[2][0]}`,
          t("检查列顺序、金额与发票号。", "Check column order, amounts and invoice numbers."),
          6,
        )}
      {frame === 3 && (
        <>
          <div className="bubble">{follow}</div>
          {renderTool("peer_send", "Codex", follow, 4)}
        </>
      )}
      {frame >= 7 && (
        <>
          <p>
            <b>{t("两个会话都已回报", "Both sessions reported back")}</b>
          </p>
          <div className="bubble">
            {renderPeer(1, 5)}
            <br />
            {t(
              "已交付 export.ts，发票号按文本写入。",
              "Delivered export.ts with text invoice IDs.",
            )}
          </div>
          <div className="bubble">
            {renderPeer(2, 6)}
            <br />
            {report}
          </div>
          {frame === 8 && (
            <>
              <p>
                {t(
                  "已支持按筛选结果导出 Excel，验收通过。",
                  "Filtered Excel export is ready. All checks passed.",
                )}
              </p>
              <button type="button" className="doc-link" onClick={() => onSeek(6)}>
                <Icon name="file" />
                export.test.ts <small>24 / 24</small>
                <Icon name="external" />
              </button>
            </>
          )}
        </>
      )}
    </>
  );
}

export function CodingChildTranscript({
  frame,
  current,
  parent,
  t,
  renderTool,
}: {
  frame: number;
  current: number;
  parent: ReactNode;
  t: Translate;
  renderTool: RenderTool;
}) {
  const follow = t("发票号要保留前导零。", "Keep leading zeros in invoice numbers.");
  const report = t(
    "24 项测试全部通过，00128 导出后仍是 00128。",
    "24 tests passed. Invoice 00128 still reads 00128.",
  );
  return (
    <>
      <div className="bubble">
        {parent}
        <br />
        {current === 1
          ? t("实现导出，保留当前筛选条件。", "Export the filtered claims.")
          : t("验证导出的工作簿和发票号。", "Verify the workbook and invoice numbers.")}
      </div>
      {current === 1 ? (
        <>
          <div className="decision">
            <b>Claude Code · peer_send</b>
            <p>{follow}</p>
          </div>
          {renderTool(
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
              {renderTool(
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
          {renderTool("Test", "export.test.ts", report)}
          <p className="passed">
            <Icon name="check" />
            {report}
          </p>
          {renderTool("peer_report", "Claude Code", report, 7)}
        </>
      )}
    </>
  );
}

export function TourTranscript({
  local,
  frame,
  current,
  sessions,
  task,
  t,
  renderTool,
  renderPeer,
  attachment,
  mapButton,
  mapOpen,
  onSeek,
  onOpenShots,
  onOpenMap,
}: {
  local: boolean;
  frame: number;
  current: number;
  sessions: readonly SessionEntry[];
  task: string;
  t: Translate;
  renderTool: RenderTool;
  renderPeer: RenderPeer;
  attachment: () => ReactNode;
  mapButton: RefObject<HTMLButtonElement | null>;
  mapOpen: boolean;
  onSeek: (next: number, play?: boolean) => void;
  onOpenShots: (index: number) => void;
  onOpenMap: () => void;
}) {
  if (local) {
    return current === 0 ? (
      <CodingMainTranscript
        frame={frame}
        sessions={sessions}
        t={t}
        renderTool={renderTool}
        renderPeer={renderPeer}
        onSeek={onSeek}
      />
    ) : (
      <CodingChildTranscript
        frame={frame}
        current={current}
        parent={renderPeer(0, 2)}
        t={t}
        renderTool={renderTool}
      />
    );
  }
  if (frame >= 5) {
    return (
      <HandoffTranscript
        frame={frame}
        t={t}
        attachment={attachment}
        task={task}
        onSeek={onSeek}
        onOpenShots={onOpenShots}
      />
    );
  }
  return (
    <ReviewTranscript
      frame={frame}
      t={t}
      renderTool={renderTool}
      attachment={attachment}
      mapButton={mapButton}
      mapOpen={mapOpen}
      onOpenMap={onOpenMap}
    />
  );
}
