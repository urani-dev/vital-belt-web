import type { ReasonKey } from "../domain/classify";
import type { Dictionary } from "../i18n/ja";

/** Mẫu 推奨対応 (F7) (xử lý đề xuất); nội dung nằm trong từ điển `recommendation`. */
export type RecommendationKey = keyof Dictionary["recommendation"];

export function recommendationFor(reason: ReasonKey | undefined): RecommendationKey {
  if (reason === "heatRisk" || reason === "envRisk") return "heat";
  if (reason === "signalLost") return "signalLost";
  if (reason === "notWorn") return "notWorn";
  return "general";
}
