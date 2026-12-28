import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  DEFAULT_THRESHOLDS,
  METRIC_META,
  validateThresholds,
  type Bound,
  type MetricRule,
  type ThresholdConfig,
  type ThresholdError,
} from "../domain/thresholds";
import { formatDateTime } from "../domain/labels";
import type { Dictionary } from "../i18n/ja";
import { useAuth } from "../store/auth";
import { useT } from "../store/lang";
import { useThresholds } from "../store/thresholds";
import { LangSwitch } from "../components/LangSwitch";

const TOAST_MS = 3_000;

type Level = "caution" | "priority";
type Side = keyof Bound;

function NumberField({
  value,
  onChange,
  error,
  prefix,
  unit,
  label,
}: {
  value: number | undefined;
  onChange: (v: number) => void;
  error?: string;
  prefix: string;
  unit: string;
  label: string;
}) {
  return (
    <div>
      <label className="flex items-center gap-1 text-xs">
        <span className="w-8 shrink-0 text-right text-muted">{prefix}</span>
        <input
          type="number"
          inputMode="decimal"
          aria-label={label}
          aria-invalid={Boolean(error)}
          value={value === undefined || Number.isNaN(value) ? "" : value}
          onChange={(e) => onChange(e.target.value === "" ? Number.NaN : Number(e.target.value))}
          className={`w-20 rounded-md border px-2 py-1 text-right tabular-nums outline-none focus:border-ink ${
            error ? "border-priority" : "border-line"
          }`}
        />
        <span className="text-[10px] text-muted">{unit}</span>
      </label>
      {error && <p className="mt-0.5 text-[10px] text-priority">{error}</p>}
    </div>
  );
}

/** Ngưỡng hai chiều dùng so sánh chặt (>, <); một chiều dùng (≥, ≤) — khớp domain/thresholds.ts. */
function prefixFor(rule: MetricRule, side: Side): string {
  const strict = rule.direction === "both";
  if (side === "high") return strict ? ">" : "≥";
  return strict ? "<" : "≤";
}

function errorText(error: ThresholdError | undefined, t: Dictionary): string | undefined {
  if (!error) return undefined;
  return error.kind === "range" ? t.settings.errors.range(error.min, error.max) : t.settings.errors[error.kind];
}

/** F13 — アラート閾値設定. */
export function ThresholdSettingsPage() {
  const t = useT();
  const saved = useThresholds();
  const user = useAuth((s) => s.user);
  const [draft, setDraft] = useState<ThresholdConfig>(() => structuredClone(saved.config));
  /** Lần lưu gần nhất đang hiện thông báo; mỗi lần lưu một giá trị mới để đếm lại từ đầu. */
  const [toast, setToast] = useState<{ savedAt: number } | null>(null);
  const errors = validateThresholds(draft);
  const hasErrors = Object.keys(errors).length > 0;
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved.config);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const setBound = (index: number, level: Level, side: Side, value: number) =>
    setDraft((d) => {
      const next = structuredClone(d);
      const rule = next.rules[index];
      if (rule) rule[level][side] = value;
      return next;
    });

  const setDuration = (key: Exclude<keyof ThresholdConfig, "rules">, value: number) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const save = () => {
    if (hasErrors) return;
    saved.save(draft, user?.email ?? t.settings.admin);
    setToast({ savedAt: Date.now() });
  };

  const sides = (rule: MetricRule): Side[] =>
    rule.direction === "both" ? ["low", "high"] : rule.direction === "low" ? ["low"] : ["high"];

  const durations: Array<{ key: Exclude<keyof ThresholdConfig, "rules">; unit: string; prefix: string }> = [
    { key: "sustainSec", unit: t.settings.seconds, prefix: "≥" },
    { key: "locationStaleMin", unit: t.settings.minutes, prefix: ">" },
    { key: "locationUnknownMin", unit: t.settings.minutes, prefix: ">" },
    { key: "signalLostCautionSec", unit: t.settings.seconds, prefix: ">" },
    { key: "signalLostPrioritySec", unit: t.settings.seconds, prefix: ">" },
  ];

  return (
    <div className="mx-auto max-w-[960px] px-4 py-5 sm:px-6">
      <nav className="flex items-center justify-between gap-3 text-xs">
        <Link to="/" className="text-muted hover:underline">{t.settings.back}</Link>
        <LangSwitch />
      </nav>
      <h1 className="mt-2 text-xl font-bold">{t.settings.title}</h1>
      <p className="mt-1 text-xs text-muted">
        {t.settings.description}
      </p>
      <p className="mt-1 text-[11px] text-muted">
        {t.settings.lastUpdated(saved.updatedAt ? `${formatDateTime(saved.updatedAt)}${t.app.separator}${saved.updatedBy}` : t.settings.initial)}
      </p>

      <section className="mt-5 overflow-x-auto rounded-xl bg-panel p-4">
        <table className="w-full min-w-[620px] text-left text-xs">
          <thead className="text-[11px] text-muted">
            <tr className="border-b border-line">
              <th className="py-2 pr-3 font-normal">{t.settings.metric}</th>
              <th className="py-2 pr-3 font-normal">{t.settings.direction}</th>
              <th className="py-2 pr-3 font-normal"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-caution" />{t.level.caution}</th>
              <th className="py-2 font-normal"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-priority" />{t.level.priority}</th>
            </tr>
          </thead>
          <tbody>
            {draft.rules.map((rule, index) => {
              const meta = METRIC_META[rule.key];
              return (
                <tr key={rule.key} className="border-b border-line/70 last:border-0 align-top">
                  <td className="py-3 pr-3 font-bold">{t.metric[rule.key]}</td>
                  <td className="py-3 pr-3 text-[11px] text-muted">{t.settings.directions[rule.direction]}</td>
                  {(["caution", "priority"] as const).map((level) => (
                    <td key={level} className="space-y-1.5 py-3 pr-3">
                      {sides(rule).map((side) => (
                        <NumberField
                          key={side}
                          label={`${t.metric[rule.key]} ${t.level[level]} ${side === "high" ? t.settings.upper : t.settings.lower}`}
                          prefix={prefixFor(rule, side)}
                          unit={meta.unit}
                          value={rule[level][side]}
                          error={errorText(errors[`${rule.key}.${level}.${side}`], t)}
                          onChange={(v) => setBound(index, level, side, v)}
                        />
                      ))}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="mt-4 rounded-xl bg-panel p-4">
        <h2 className="text-sm font-bold">{t.settings.durationTitle}</h2>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {durations.map((d) => (
            <div key={d.key}>
              <p className="text-xs font-medium">{t.settings.durations[d.key].label}</p>
              <p className="mb-1 text-[10px] text-muted">{t.settings.durations[d.key].note}</p>
              <NumberField
                label={t.settings.durations[d.key].label}
                prefix={d.prefix}
                unit={d.unit}
                value={draft[d.key]}
                error={errorText(errors[d.key], t)}
                onChange={(v) => setDuration(d.key, v)}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={save}
          disabled={hasErrors || !dirty}
          className="rounded-md bg-ink px-5 py-2 text-sm font-medium text-white disabled:opacity-40"
        >
          {t.settings.save}
        </button>
        <button
          type="button"
          onClick={() => setDraft(structuredClone(saved.config))}
          disabled={!dirty}
          className="rounded-md border border-line bg-panel px-4 py-2 text-sm disabled:opacity-40"
        >
          {t.settings.cancel}
        </button>
        <button
          type="button"
          onClick={() => setDraft(structuredClone(DEFAULT_THRESHOLDS))}
          className="rounded-md border border-line bg-panel px-4 py-2 text-sm"
        >
          {t.settings.restore}
        </button>
        {hasErrors && <span className="text-xs text-priority">{t.settings.checkInput}</span>}
      </div>

      {saved.audit.length > 0 && (
        <section className="mt-6">
          <h2 className="text-sm font-bold">{t.settings.history}</h2>
          <ul className="mt-2 space-y-1 text-[11px] text-muted">
            {saved.audit.slice(0, 10).map((entry) => (
              <li key={entry.changedAt}>
                {formatDateTime(entry.changedAt)}{t.app.separator}{entry.changedBy}
              </li>
            ))}
          </ul>
        </section>
      )}

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-lg bg-ink px-4 py-2.5 text-sm text-white shadow-lg">
          {t.settings.saved}
        </div>
      )}
    </div>
  );
}
