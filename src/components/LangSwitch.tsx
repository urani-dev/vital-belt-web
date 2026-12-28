import { useLang, useT, type Lang } from "../store/lang";

const OPTIONS: Array<{ lang: Lang; label: string; name: string }> = [
  { lang: "en", label: "EN", name: "English" },
  { lang: "ja", label: "JP", name: "日本語" }, // Tiếng Nhật
];

/** Nút chuyển ngôn ngữ EN / JP. */
export function LangSwitch() {
  const lang = useLang((s) => s.lang);
  const setLang = useLang((s) => s.setLang);
  const t = useT();
  return (
    <div role="group" aria-label={t.app.language} className="inline-flex overflow-hidden rounded-md border border-line bg-panel text-xs">
      {OPTIONS.map((o) => (
        <button
          key={o.lang}
          type="button"
          lang={o.lang}
          aria-label={o.name}
          aria-pressed={lang === o.lang}
          onClick={() => setLang(o.lang)}
          className={`px-2.5 py-1.5 ${lang === o.lang ? "bg-ink font-medium text-white" : "text-muted hover:bg-subtle"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
