import { defineServerModule } from "@aihot/backend/modules";
import { PEOPLE } from "./people.ts";

export const buildersServer = defineServerModule({
  name: "builders",
  topics: {
    page: {
      read: ({ topic, page }) => topic.slug === "ai-builder" && page === 1
        ? { recheck: [], part: () => PEOPLE }
        : null,
    },
  },
});
