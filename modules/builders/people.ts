import { L, type Phrase } from "@aihot/contracts/i18n";

export interface Builder {
  name: Phrase;
  handle: string;
  language: "zh" | "en" | "both";
  focus: Phrase;
  work: Phrase;
  url: string;
}

export const PEOPLE: readonly Builder[] = [
  {
    name: L("张 Zara", "Zara Zhang"), handle: "zarazhangrui", language: "both",
    focus: L("她把每天想读的 X 作者、博客和播客整理成了自己的 AI 简报。", "She built a personal AI digest from the X accounts, blogs and podcasts she wants to read."),
    work: L("Follow Builders 源码", "Follow Builders on GitHub"), url: "https://github.com/zarazhangrui/follow-builders",
  },
  {
    name: L("向阳乔木", "Xiangyang Qiaomu"), handle: "vista8", language: "zh",
    focus: L("把自用的双语阅读器开源，展示订阅、翻译和读后点评怎样放在同一个界面。", "His bilingual feed reader combines subscriptions, translation and readers’ notes in one interface."),
    work: L("QMReader 阅读器", "QMReader"), url: "https://github.com/joeseesun/qmreader",
  },
  {
    name: L("歸藏", "Guizang"), handle: "op7418", language: "zh",
    focus: L("用产品的真实界面制作演示短片，公开从分镜、动效到配乐的工作流。", "He makes demo films from real product interfaces and shares his process for storyboards, motion and sound."),
    work: L("产品演示视频 Skill", "Product video skill"), url: "https://github.com/op7418/guizang-product-video-skill",
  },
  {
    name: L("李继刚", "Li Jigang"), handle: "lijigang", language: "zh",
    focus: L("把读论文、拆解概念和回看自己思维盲区的方法写成可复用的 Skills。", "His skills turn reading research, unpacking concepts and reviewing blind spots into repeatable exercises."),
    work: L("思考与阅读 Skills", "Thinking and reading skills"), url: "https://github.com/lijigang/ljg-skills",
  },
  {
    name: L("橘子 · Orange AI", "Orange AI"), handle: "oran_ge", language: "zh",
    focus: L("从 ListenHub 到 Cola，复盘一次次产品转向是怎样做出决定的。", "The founder of ListenHub and Cola explains the decisions behind a series of product pivots."),
    work: L("创始人访谈《从 ListenHub 到 Cola》", "Founder interview on ListenHub and Cola"), url: "https://www.xiaoyuzhoufm.com/episode/6a4512af2e335a35a80c8494",
  },
  {
    name: L("Peter Yang", "Peter Yang"), handle: "petergyang", language: "en",
    focus: L("用自己做的影音推荐网站演示如何写需求、选设计参考、搭原型并做出可用产品。", "He documents how he defined, designed and built a working film and game recommendation app."),
    work: L("Tastemaker 制作实录", "Building Tastemaker"), url: "https://creatoreconomy.so/p/full-tutorial-from-idea-to-app-with",
  },
  {
    name: L("Thariq Shihipar", "Thariq Shihipar"), handle: "trq212", language: "en",
    focus: L("记录 Claude Code 团队怎样把真实任务里反复遇到的问题写进 Skills。", "He shares how the Claude Code team turns recurring problems into guidance its agents can use."),
    work: L("团队怎样使用 Skills · X 原帖", "How we use skills on X"), url: "https://x.com/trq212/status/2033949937936085378",
  },
  {
    name: L("Shreya Shankar", "Shreya Shankar"), handle: "sh_reya", language: "en",
    focus: L("和团队用 DocETL 从历年总统辩论中提取议题，再回到原文核对证据。", "Her team used DocETL to identify themes in historical US presidential debates and trace them back to the text."),
    work: L("DocETL 文档分析实例", "DocETL case study"), url: "https://data-people-group.github.io/blogs/2024/09/24/docetl/",
  },
  {
    name: L("Pieter Levels", "Pieter Levels"), handle: "levelsio", language: "en",
    focus: L("用 AI 做了打开网页就能玩的飞行模拟器，并公开记录了开发经过。", "He built a browser flight simulator with AI and documented its development in public."),
    work: L("试玩网页飞行模拟器", "Play the flight simulator"), url: "https://fly.pieter.com/",
  },
];
