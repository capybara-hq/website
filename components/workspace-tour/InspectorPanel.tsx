import type { ReactNode } from "react";
import { Icon } from "../icons";
import type { Translate } from "./helpers";

export function InspectorPanel({
  sheet,
  task,
  panelTitle,
  copyClose,
  mapOpen,
  attachment,
  onSeek,
  t,
}: {
  sheet: boolean;
  task: string;
  panelTitle: string;
  copyClose: string;
  mapOpen: boolean;
  attachment: () => ReactNode;
  onSeek: (next: number, play?: boolean) => void;
  t: Translate;
}) {
  const headers = [t("城市", "City"), t("住宿费", "Cost"), t("标准", "Limit"), t("超标", "Over")];
  const rows = [
    [t("上海", "Shanghai"), "1,380", "800", "580"],
    [t("北京", "Beijing"), "1,260", "800", "460"],
    [t("深圳", "Shenzhen"), "620", "650", "—"],
    [t("合计", "Total"), "3,260", "2,250", "1,040"],
  ];
  return (
    <div className="inspector" inert={mapOpen} key={panelTitle}>
      <b>
        <Icon name={sheet ? "file" : "kanban"} />
        {panelTitle}
        <button type="button" aria-label={copyClose} onClick={() => onSeek(sheet ? 3 : 6)}>
          <Icon name="x" />
        </button>
      </b>
      {sheet ? (
        <>
          <small>{t("文件预览", "File preview")} · XLSX</small>
          <table>
            <thead>
              <tr>
                {headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, colIndex) => (
                    <td key={`${row[0]}-${headers[colIndex]}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <small>{t("差旅明细 · 人民币", "Claims · CNY")}</small>
          <button type="button" className="w-link" onClick={() => onSeek(5, true)}>
            {t("请财务复核", "Ask Finance to review")} <Icon name="arrow-right" />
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
          <button type="button" className="w-link" onClick={() => onSeek(8)}>
            {t("查看林晓的回复", "Read Lin’s reply")} <Icon name="arrow-right" />
          </button>
        </>
      )}
    </div>
  );
}
