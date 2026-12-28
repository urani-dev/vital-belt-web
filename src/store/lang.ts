import { create } from "zustand";
import { persist } from "zustand/middleware";
import { en } from "../i18n/en";
import { ja, type Dictionary } from "../i18n/ja";

/** Ngôn ngữ giao diện; mặc định tiếng Nhật (ADMIN-SPEC). Lưu trên trình duyệt. */
export type Lang = "ja" | "en";

export const DICTIONARIES: Record<Lang, Dictionary> = { ja, en };
const DEFAULT_LANG: Lang = "ja";

/** Giá trị đọc từ localStorage có thể bị sửa tay → chỉ nhận ngôn ngữ có từ điển. */
export function toLang(value: unknown): Lang {
  return value === "ja" || value === "en" ? value : DEFAULT_LANG;
}

interface LangState {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const useLang = create<LangState>()(
  persist(
    (set) => ({
      lang: DEFAULT_LANG,
      setLang: (lang) => set({ lang }),
    }),
    {
      name: "vb-lang",
      partialize: (s) => ({ lang: s.lang }),
      merge: (persisted, current) => ({ ...current, lang: toLang((persisted as Partial<LangState> | undefined)?.lang) }),
    },
  ),
);

/** Từ điển của ngôn ngữ đang chọn; component tự render lại khi đổi ngôn ngữ. */
export function useT(): Dictionary {
  return DICTIONARIES[useLang((s) => s.lang)];
}
