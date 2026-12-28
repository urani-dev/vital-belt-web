import type { MemberRow } from "../hooks/useDashboard";
import type { Area, Category } from "../domain/types";
import { useT } from "../store/lang";
import { useUi } from "../store/ui";
import { Dot, Panel } from "./ui";

function MemberChip({ row }: { row: MemberRow }) {
  const selectedId = useUi((s) => s.selectedMemberId);
  const select = useUi((s) => s.selectMember);
  const active = row.member.id === selectedId;
  return (
    <button
      type="button"
      onClick={() => select(row.member.id)}
      className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] whitespace-nowrap ${
        active ? "bg-priority-soft ring-1 ring-priority/40" : "hover:bg-white"
      }`}
    >
      <Dot category={row.category} />
      {row.member.name}
    </button>
  );
}

interface CellProps {
  title: string;
  code?: string;
  rows: MemberRow[];
  highlight?: boolean;
}

function AreaCell({ title, code, rows, highlight }: CellProps) {
  const t = useT();
  return (
    <div className={`rounded-lg p-2.5 ${highlight ? "bg-caution-soft" : "bg-subtle"}`}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-bold">{title}</span>
        <span className="text-[10px] text-muted whitespace-nowrap">{t.areas.detected(rows.length)}</span>
      </div>
      {code && <p className="text-[10px] text-muted">{code}</p>}
      <div className="mt-1.5 flex flex-wrap gap-1">
        {rows.length === 0 ? (
          <span className="text-[11px] text-muted">{t.areas.none}</span>
        ) : (
          rows.map((row) => <MemberChip key={row.member.id} row={row} />)
        )}
      </div>
    </div>
  );
}

/** F4 — エリア別の人数. */
export function AreaBoard({ rows, areas }: { rows: MemberRow[]; areas: Area[] }) {
  const t = useT();
  const located = (areaId: string) => rows.filter((r) => r.locationState !== "unknown" && r.member.location.areaId === areaId);
  const waiting = rows.filter((r) => r.locationState === "unknown");
  const count = (c: Category) => rows.filter((r) => r.category === c).length;
  return (
    <Panel
      id="areas"
      title={t.areas.title}
      subtitle={t.areas.subtitle}
      action={
        waiting.length > 0 && (
          <span className="rounded bg-caution-soft px-1.5 py-0.5 text-[10px] text-caution">{t.areas.waiting(waiting.length)}</span>
        )
      }
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {areas.map((area) => (
          <AreaCell key={area.id} title={area.name} code={area.code} rows={located(area.id)} />
        ))}
        <AreaCell title={t.areas.waitingTitle} rows={waiting} highlight={waiting.length > 0} />
      </div>
      <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[11px] text-muted">
        <Dot category="priority" />
        {(["priority", "caution", "normal"] as const).map((c) => t.areas.count(t.category[c], count(c))).join(" / ")}{t.app.gap}{t.areas.note}
      </p>
    </Panel>
  );
}
