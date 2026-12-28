import type { MemberLocation } from "./types";
import type { Reason } from "./classify";
import type { Dictionary } from "../i18n/ja";
import { STATUS_MOVING, STATUS_NO_PERSON, UNKNOWN_SCORE } from "./classify";

/** Đổi giá trị dữ liệu thành chữ hiển thị, theo từ điển `t` của ngôn ngữ đang chọn. */

export const EMPTY_VALUE = "—";

/** Mã tư thế packet → khóa từ điển (ADMIN-SPEC §8.1). */
const POSTURE_KEY: Record<number, keyof Dictionary["posture"]> = {
  0: "undetermined",
  1: "standing",
  2: "supine",
  3: "prone",
  4: "left",
  5: "right",
  6: "inverted",
};

/** null khi đang đeo bình thường (status 0) — không cần nhãn. */
export function sensorStateLabel(status: number, t: Dictionary): string | null {
  if (status === STATUS_NO_PERSON) return t.sensor.notWorn;
  if (status === STATUS_MOVING) return t.sensor.moving;
  return null;
}

export function postureLabel(code: number, t: Dictionary): string {
  const key = POSTURE_KEY[code];
  return key ? t.posture[key] : EMPTY_VALUE;
}

/** Điểm 0–100; 255 (packet) hoặc null (displayScores) = không xác định → "—". */
export function scoreText(value: number | null): string {
  return value === null || value === UNKNOWN_SCORE ? EMPTY_VALUE : String(value);
}

/** Nhịp mạch/thở; 0 = không đo được → "—". */
export function rateText(value: number): string {
  return value > 0 ? String(value) : EMPTY_VALUE;
}

export function reasonText(reason: Reason, t: Dictionary): string {
  return t.reason[reason.key][reason.side];
}

/** Level 1..5 của packet → câu nhận xét. 3 trở lên = ổn định. */
export function pulseComment(level: number, t: Dictionary): string {
  return level >= 3 ? t.pulseComment.stable : t.pulseComment.unstable;
}

export function breathComment(level: number, t: Dictionary): string {
  return level >= 3 ? t.breathComment.stable : t.breathComment.unstable;
}

/** "20 秒前" / "20 sec ago", rồi phút, rồi giờ. */
export function relativeTime(from: number, now: number, t: Dictionary): string {
  const sec = Math.max(0, Math.floor((now - from) / 1000));
  if (sec < 60) return t.time.secondsAgo(sec);
  const min = Math.floor(sec / 60);
  if (min < 60) return t.time.minutesAgo(min);
  return t.time.hoursAgo(Math.floor(min / 60));
}

/** "GPS 更新 20 秒前・端末 GPS" (GPS cập nhật 20 giây trước, nguồn điện thoại); không có tọa độ → "GPS 位置なし". */
export function gpsText(location: MemberLocation, now: number, t: Dictionary): string {
  if (location.lat === null) return t.location.none;
  return t.location.updated(relativeTime(location.updatedAt, now, t), location.source ? t.location[location.source] : null);
}

export function formatTime(ts: number): string {
  const d = new Date(ts);
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function formatDateTime(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${formatTime(ts)}`;
}
