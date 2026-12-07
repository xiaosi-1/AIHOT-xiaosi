import { IconUsers } from "@aihot/web/components/icons";
import { L } from "@aihot/contracts/i18n";
import { defineWebModule } from "@aihot/web/modules";

const to = "/topics/ai-builder";
const label = L("AI Builder 博主", "AI builders");

export const buildersWeb = defineWebModule({
  name: "builders",
  sidebar: { sectionKey: "content", section: L("内容", "News"), items: [{ to, label, icon: IconUsers }] },
  tools: [{ to: `${to}#builders`, label, icon: <IconUsers size={20} />, featuredOnPhone: true }],
  topicPage: () => import("./web/directory"),
});
