// 英文版用的行业词：类别、标签、主题和公司的英文名。键是 taxonomy.ts、topics.json 里的中文写法或 key；
// 换行业时和它们一起改。网页英文页和英文的公开接口都读这里，没写到的词照原样显示；tests/industry-english.standalone.test.ts 检查都写到了。
import type { CATEGORIES } from "./taxonomy.ts";

type CategoryKey = (typeof CATEGORIES)[number]["key"];

/** 类别：筛选标签、分类 RSS 标题、日报栏目。 */
export const CATEGORY_EN: Record<CategoryKey, { label: string; feedLabel: string; section: string }> = {
  methods: { label: "Methods", feedLabel: "Methods", section: "Methods" },
  cases: { label: "Case studies", feedLabel: "Case studies", section: "Case studies" },
  workflows: { label: "Workflow experiments", feedLabel: "Workflow experiments", section: "Workflow experiments" },
};

export const TAG_EN: Record<string, string> = {
  "方法论": "Methods",
  "实践案例": "Case studies",
  "创新玩法": "Workflow experiments",
  "模型发布": "Model releases",
  "产品更新": "Product updates",
  "行业动态": "Industry news",
  "论文/研究": "Research",
  "论文": "Research papers",
  "教程/实践": "Tutorials and practice",
  "教程": "Tutorials",
  "大佬观点": "Perspectives",
  "其他": "Other",
  "场景选择": "Use-case selection",
  "组织变革": "Organizational change",
  "人机协作": "Human oversight",
  "效果评估": "Evaluation",
  "试点": "Pilot",
  "上线运行": "In production",
  "失败复盘": "Failure analysis",
  "销售": "Sales",
  "客户服务": "Customer service",
  "知识管理": "Knowledge management",
  "运营": "Operations",
  "研发": "Engineering",
  "教学培训": "Learning and training",
  "工作流自动化": "Workflow automation",
  "开源/仓库": "Open source",
  "AI Builder": "AI Builder",
  "开源": "Open source",
  "美团": "Meituan",
};

export const TOPIC_EN: Record<string, { name: string; definition: string }> = {
  "meituan": { name: "Meituan", definition: "AI in service operations, recommendations and engineering at Meituan." },
  "amazon": { name: "Amazon / AWS", definition: "AI implementations documented by Amazon and its AWS customers." },
  "github": { name: "GitHub", definition: "AI workflows in coding, review and software delivery." },
  "microsoft": { name: "Microsoft / Copilot", definition: "AI in office work, collaboration and business systems." },
  "anthropic": { name: "Anthropic / Claude", definition: "Claude in team workflows, tool use and human review." },
  "openai": { name: "OpenAI / ChatGPT", definition: "How organizations use ChatGPT and the OpenAI API at work." },
  "google": { name: "Google / Gemini", definition: "Team adoption of Gemini and Google Cloud." },
  "qwen": { name: "Qwen", definition: "Qwen in internal knowledge systems, assistants and local deployments." },
  "meta": { name: "Meta", definition: "AI in advertising, content operations and internal tools at Meta." },
  "sales": { name: "Sales & service", definition: "How teams handle sales follow-up, service tickets and quality checks." },
  "knowledge": { name: "Enterprise knowledge", definition: "Organizing knowledge, retrieving evidence and checking answers." },
  "operations": { name: "Operations", definition: "AI in document processing, operations and handoffs." },
  "learning": { name: "Learning & training", definition: "Applications in teaching, onboarding and workplace learning." },
  "engineering": { name: "Engineering delivery", definition: "How teams review, test and deliver AI-assisted work." },
  "adoption": { name: "Adoption & organization", definition: "Selecting a pilot, assigning responsibility and deciding whether to scale." },
  "evaluation": { name: "Evaluation", definition: "Setting baselines, comparing costs and learning from failed trials." },
  "human-review": { name: "Human oversight", definition: "Where people review outputs, approve actions and take over." },
  "agent": { name: "Agents & automation", definition: "Agents that act on work inputs and produce results people can verify." },
  "open-source": { name: "Open-source workflows", definition: "Working methods with code, templates or runnable examples." },
  "ai-builder": { name: "AI builder field notes", definition: "First-hand accounts in Chinese and English of building products or work tools with AI, testing them and acting on feedback." },
  "methods": { name: "Methods", definition: "Frameworks and evidence for choosing, evaluating and organizing AI work." },
  "cases": { name: "Case studies", definition: "Pilots, deployments, expansions and lessons from unsuccessful trials." },
  "workflows": { name: "Workflow experiments", definition: "Practical experiments with inputs, actions, outputs and review steps." },
};

export const TOPIC_GROUP_EN: Record<string, { name: string; blurb: string }> = {
  genre: { name: "Reading paths", blurb: "Choose a decision framework, a case study or a workflow to try." },
  field: { name: "Work at a glance", blurb: "Follow business workflows and the decisions involved in implementation." },
  company: { name: "Companies & teams", blurb: "Follow applications and lessons documented by these teams." },
};

export const RELEASE_UNIT_EN = { one: "first-party case", many: "first-party cases" };
