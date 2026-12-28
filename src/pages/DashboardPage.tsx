import { useEffect } from "react";
import { isFeedStale, useDashboard } from "../hooks/useDashboard";
import { localizeAreas } from "../i18n/localize";
import { useLang, useT } from "../store/lang";
import { useUi } from "../store/ui";
import { Header } from "../components/Header";
import { KpiBar } from "../components/KpiBar";
import { MemberMap } from "../components/MemberMap";
import { AreaBoard } from "../components/AreaBoard";
import { PriorityBanner } from "../components/PriorityBanner";
import { MemberList } from "../components/MemberList";
import { ResponseSupport } from "../components/ResponseSupport";
import { MemberDetail } from "../components/MemberDetail";

export function DashboardPage() {
  const t = useT();
  const lang = useLang((s) => s.lang);
  const data = useDashboard();
  const selectedId = useUi((s) => s.selectedMemberId);
  const select = useUi((s) => s.selectMember);

  // Mặc định chọn người đứng đầu danh sách 確認優先順.
  const firstId = data?.rows[0]?.member.id;
  useEffect(() => {
    if (!selectedId && firstId) select(firstId);
  }, [selectedId, firstId, select]);

  if (!data || (data.snapshot.members.length > 0 && data.rows.length === 0)) {
    return <p className="p-8 text-sm text-muted">{t.app.loadingData}</p>;
  }

  const { snapshot, rows, counts, categorySince, now } = data;
  const areas = localizeAreas(snapshot.areas, lang, t);
  const connected = !isFeedStale(snapshot.feed.lastReceivedAt, now);
  if (rows.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
        <Header operation={snapshot.operation} feed={snapshot.feed} now={now} />
        <p role="status" className="mt-8 rounded-xl bg-panel p-8 text-center text-sm text-muted">
          {t.empty[snapshot.feed.state]}
        </p>
      </div>
    );
  }
  const selected = rows.find((r) => r.member.id === selectedId) ?? rows[0];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
      <Header operation={snapshot.operation} feed={snapshot.feed} now={now} />
      <div className="mt-4">
        <KpiBar counts={counts} total={rows.length} connected={connected} />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <MemberMap rows={rows} operation={snapshot.operation} areas={areas} now={now} />
          <AreaBoard rows={rows} areas={areas} />
          <PriorityBanner rows={rows} areas={areas} now={now} detectedAt={categorySince} />
          <MemberList rows={rows} areas={areas} updatedAt={snapshot.updatedAt} now={now} />
        </div>
        {selected && (
          <div className="min-w-0 space-y-4">
            <ResponseSupport row={selected} rows={rows} areas={areas} now={now} />
            <MemberDetail key={selected.member.id} row={selected} areas={areas} now={now} />
          </div>
        )}
      </div>
      <p className="mt-6 text-[10px] text-muted">{t.app.disclaimer}</p>
    </div>
  );
}
