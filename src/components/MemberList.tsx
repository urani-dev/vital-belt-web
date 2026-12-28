import type { MemberRow } from "../hooks/useDashboard";
import type { Area, Category } from "../domain/types";
import { postureLabel, relativeTime, scoreText } from "../domain/labels";
import type { Dictionary } from "../i18n/ja";
import { useT } from "../store/lang";
import { useUi, type MemberFilter } from "../store/ui";
import { DemoTag, Panel, SensorTag, StatusBadge } from "./ui";

const FILTERS: MemberFilter[] = ["all", "priority", "caution", "normal"];

function locationText(row: MemberRow, areas: Area[], t: Dictionary): string {
  const { areaId, lastKnownAreaId } = row.member.location;
  if (row.locationState === "unknown") {
    return t.location.unknown(areas.find((a) => a.id === lastKnownAreaId)?.code ?? "");
  }
  const area = areas.find((a) => a.id === areaId);
  return area ? `${area.name}${t.app.separator}${area.code}` : "";
}

interface Props {
  rows: MemberRow[];
  areas: Area[];
  updatedAt: number;
  now: number;
}

/** F6 — メンバー (確認優先順). */
export function MemberList({ rows, areas, updatedAt, now }: Props) {
  const t = useT();
  const filter = useUi((s) => s.memberFilter);
  const setFilter = useUi((s) => s.setMemberFilter);
  const selectedId = useUi((s) => s.selectedMemberId);
  const select = useUi((s) => s.selectMember);

  const count = (key: MemberFilter) => (key === "all" ? rows.length : rows.filter((r) => r.category === key).length);
  const visible = filter === "all" ? rows : rows.filter((r) => r.category === (filter as Category));

  return (
    <Panel id="members" title={t.members.title} action={<span className="text-[11px] text-muted">{t.members.order}</span>}>
      <div className="flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-md px-2.5 py-1 text-[11px] ${
              filter === f ? "bg-ink text-white" : "bg-subtle text-ink hover:bg-line"
            }`}
          >
            {f === "all" ? t.members.all : t.category[f]} {count(f)}
          </button>
        ))}
      </div>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="text-[10px] text-muted">
            <tr className="border-b border-line">
              <th className="py-1.5 pr-2 font-normal" colSpan={2}>{t.members.member}</th>
              <th className="py-1.5 pr-2 font-normal">{t.members.status}</th>
              <th className="py-1.5 pr-2 font-normal">{t.members.overall}</th>
              <th className="py-1.5 font-normal">{t.members.posture}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => {
              const active = row.member.id === selectedId;
              return (
                <tr
                  key={row.member.id}
                  onClick={() => select(row.member.id)}
                  className={`cursor-pointer border-b border-line/70 last:border-0 ${active ? "bg-subtle" : "hover:bg-subtle/60"}`}
                >
                  <td className="w-8 py-2.5 pl-1 text-[10px] text-muted">{row.member.no}</td>
                  <td className="py-2.5 pr-2">
                    <p className="font-bold">
                      {row.member.name}
                      {row.member.isDemo && <DemoTag />}
                    </p>
                    <p className={`text-[10px] ${row.locationState === "unknown" ? "text-caution" : "text-muted"}`}>
                      {locationText(row, areas, t)}
                    </p>
                  </td>
                  <td className="py-2.5 pr-2">
                    <StatusBadge category={row.category} />
                    <SensorTag status={row.member.vitals.status} />
                  </td>
                  <td className="py-2.5 pr-2 whitespace-nowrap">
                    <b className="text-sm tabular-nums">{scoreText(row.member.vitals.overall)}</b>
                    <span className="text-[10px] text-muted"> /100</span>
                  </td>
                  {/* Không tô màu cảnh báo: tư thế nằm chưa có quy tắc ngã được xác nhận (firestore-web-spec §8). */}
                  <td className="py-2.5 text-[11px]">
                    {postureLabel(row.member.vitals.posture, t)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[10px] text-muted">{t.members.updated(relativeTime(updatedAt, now, t))}</p>
    </Panel>
  );
}
