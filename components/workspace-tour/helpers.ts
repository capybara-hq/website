import type { ReactNode } from "react";

export const LAST_FRAME = 8;
export const TIMELINE_FRAMES = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const;
export const MARK_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330] as const;
export const STORY_MODES = [false, true] as const;
export const STOP_TARGETS = [2, 4, 7] as const;
export const SHOTS = ["review", "map", "skills"] as const;
export const NAMES = ["Grant", "Claude Code", "Codex"] as const;

export type Translate = (zh: string, en: string) => string;
export type SessionEntry = readonly [string, number, number];
export type RenderTool = (key: string, label: string, detail: string, link?: number) => ReactNode;
export type RenderPeer = (index: number, destination: number) => ReactNode;

export function script(t: Translate, local: boolean): ReadonlyArray<readonly [string, string]> {
  if (local) {
    return [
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
    ];
  }
  return [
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

export function tourGroup(local: boolean, frame: number): number {
  if (local) return Math.floor(frame / 3);
  if (frame < 3) return 0;
  if (frame < 5) return 1;
  return 2;
}

export function playbackAction(frame: number, playing: boolean): "replay" | "pause" | "play" {
  if (frame === LAST_FRAME) return "replay";
  return playing ? "pause" : "play";
}

export function playbackControl(t: Translate, frame: number, playing: boolean): string {
  if (frame === LAST_FRAME) return t("重播", "Replay");
  return playing ? t("暂停", "Pause") : t("播放", "Play");
}

export function currentSessionIndex(local: boolean, frame: number): number {
  if (!local) return 0;
  if (frame === 4 || frame === 5) return 1;
  if (frame === 6) return 2;
  return 0;
}

export function sessionTargetFrame(
  index: number,
  local: boolean,
  frame: number,
  dest: number,
): number {
  if (index !== 0) return dest;
  if (!local) return 3;
  return frame >= 7 ? 8 : Math.min(frame, 3);
}

export function agentModelName(agent: number): string {
  if (agent === 1) return "Claude Sonnet";
  if (agent === 2) return "Codex";
  return "DeepSeek";
}

export function timelineStepIndex(local: boolean, frameIndex: number): number {
  if (!local && frameIndex === 5) return 2;
  return Math.floor(frameIndex / 3);
}

export function reviewChecks(t: Translate): ReadonlyArray<readonly [string, string]> {
  return [
    [
      t("检查三张发票是否齐全", "Verify all three receipts"),
      t("三张发票齐全，金额与报销单一致。", "All three receipts match the claimed amounts."),
    ],
    [
      t("按城市核对住宿标准", "Compare hotel rates with city limits"),
      t(
        "上海超出 ¥580，北京超出 ¥460。深圳未超标。",
        "Shanghai is ¥580 over and Beijing ¥460 over. Shenzhen is within policy.",
      ),
    ],
  ];
}

export function tourSessions(t: Translate, local: boolean): readonly SessionEntry[] {
  if (local) {
    return [
      [t("报销导出", "Expense export"), 1, 0],
      [t("实现 Excel 导出", "Excel export"), 2, 4],
      [t("验证导出结果", "Export tests"), 0, 6],
    ];
  }
  return [[t("差旅报销审核", "Travel claims"), 0, 0]];
}
