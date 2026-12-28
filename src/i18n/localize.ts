import type { Area, AreaMaster, LocalizedText } from "../domain/types";
import type { Lang } from "../store/lang";
import type { Dictionary } from "./ja";

/** Tên theo ngôn ngữ đang chọn; chưa nhập tiếng Anh thì dùng tiếng Nhật, không để trống. */
export function localize(text: LocalizedText, lang: Lang): string {
  return (lang === "en" && text.en?.trim()) || text.ja;
}

export function localizeAreas(areas: AreaMaster[], lang: Lang, t: Dictionary): Area[] {
  return areas.map((a) => ({ id: a.id, code: t.areas.code(a.no), name: localize(a.name, lang) }));
}
