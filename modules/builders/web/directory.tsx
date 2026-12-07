import type { TopicPagePart } from "@aihot/web/modules";
import { L, useT } from "@aihot/web/lib/i18n";
import type { Builder } from "../people";

function Directory({ data }: { data: unknown }) {
  const t = useT();
  const people = data as Builder[];
  return (
    <section id="builders" aria-labelledby="builder-directory-title" className="scroll-mt-8">
      <h2 id="builder-directory-title" className="text-ui-heading-sm font-bold text-ink">{t("AI Builder 博主", "AI builders")}</h2>
      {(["zh", "en"] as const).map((language) => (
        <div key={language} className="mt-5">
          <h3 className="mb-2 text-ui-label font-semibold text-ink-3">{language === "zh" ? t("中文与双语", "Chinese and bilingual") : t("英文", "English")}</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {people.filter((p) => p.language === language || (language === "zh" && p.language === "both")).map((p) => (
              <li key={p.handle} className="card flex min-w-0 flex-col items-start px-4 py-3.5">
                <a className="group flex flex-wrap items-baseline gap-x-2 text-ink hover:text-accent" href={`https://x.com/${p.handle}`}>
                  <span className="text-ui-body font-bold">{t(p.name)}</span>
                  <span className="text-ui-caption-lg text-ink-3 group-hover:text-accent">@{p.handle}</span>
                </a>
                <p className="my-2 flex-1 text-ui-label leading-relaxed text-ink-2">{t(p.focus)}</p>
                <a className="text-ui-label font-medium text-accent hover:underline" href={p.url}>{t(p.work)} <span aria-hidden="true">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

const directory: TopicPagePart = {
  name: L("博主", "Builders"),
  shows: (data) => Array.isArray(data) && data.length > 0,
  Block: Directory,
  entries: (data) => (data as Builder[]).map((p) => ({ title: p.name.zh, href: null })),
  news: () => [],
};
export default directory;
