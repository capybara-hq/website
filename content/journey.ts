export const journey = {
  zh: {
    badge: "开源 · 可私有部署  /  Apache 2.0",
    first: "让人与智能体",
    last: "一起工作",
    intro:
      "从手机接续电脑上的 Claude Code 或 Codex 会话，让团队智能体分工协作，把常用流程变成共享技能。",
    start: "开始部署",
    tour: "看看工作区",
    workspace: "团队工作区",
    caption: "Capybara 实际界面 · 示例数据与脚本回复",
    zoom: "查看原图",
    close: "关闭",
    shots: ["审核会话", "智能体图", "技能库"],
    access: "本地接入",
    accessTitle: "离开工位，工作继续",
    modes: [
      {
        label: "本地智能体",
        detail:
          "出门才想起还有一项测试没跑？在手机上接着问 Claude Code 或 Codex，代码和工具都留在电脑上。",
        link: "接入本地智能体",
        nodes: [
          ["手机", "接续报销导出的会话"],
          ["Capybara", "同步消息和测试进度"],
          ["MacBook", "运行测试，发回结果"],
        ],
      },
      {
        label: "服务端智能体",
        detail:
          "在手机上请 Grant 整理 Mac 上的发票。授权后，Grant 在服务器上安排任务，Mac 就地归档文件，汇总表发回会话。",
        link: "了解设备授权",
        nodes: [
          ["手机", "选择已连接的 MacBook"],
          ["你的服务器", "智能体规划并协调任务"],
          ["授权的电脑", "在本机整理文件"],
        ],
      },
    ],
  },
  en: {
    badge: "Open-source AI agent platform  /  Apache 2.0",
    first: "People and agents,",
    last: "working together",
    intro:
      "Bring local Claude Code and Codex sessions into the same workspace as your team’s AI agents. Share skills, delegate work and host it on your own infrastructure.",
    start: "Self-host Capybara",
    tour: "See the workspace",
    workspace: "Team workspace",
    caption: "Capybara UI · Sample claims and scripted replies",
    zoom: "Full size",
    close: "Close",
    shots: ["Review", "Agent map", "Skills"],
    access: "Device access",
    accessTitle: "Pick up work away from your desk",
    modes: [
      {
        label: "Local agents",
        detail:
          "Forgot to run one more test? Pick up your Claude Code or Codex chat on your phone. Your code and tools stay on your computer.",
        link: "Connect a local agent",
        nodes: [
          ["Phone", "Resume the export conversation"],
          ["Capybara", "Sync messages and test progress"],
          ["MacBook", "Run tests and send results back"],
        ],
      },
      {
        label: "Server agents",
        detail:
          "Ask a server agent to organize invoices on your computer. Select a connected device and grant access. Your computer handles the files and the agent reports back.",
        link: "Explore device access",
        nodes: [
          ["Phone or browser", "Select a connected computer"],
          ["Your server", "Plan and coordinate the task"],
          ["Authorized computer", "Organize the files locally"],
        ],
      },
    ],
  },
};
