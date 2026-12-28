import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { gpsText, postureLabel, relativeTime } from "../domain/labels";
import { AREAS, OPERATION } from "../data/mockData";
import { toLang } from "../store/lang";
import { en } from "./en";
import { ja } from "./ja";
import { localize, localizeAreas } from "./localize";

const JAPANESE = /[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/;
const SAMPLE_DATE = new Date(2026, 11, 28);

/** Mọi chuỗi trong từ điển kèm đường dẫn khóa; câu có tham số được gọi thử với giá trị mẫu. */
function texts(node: unknown, path = ""): Array<[string, string]> {
  if (typeof node === "string") return [[path, node]];
  if (typeof node === "function") {
    const arg = path === ".time.date" ? SAMPLE_DATE : "X1";
    return [[path, String((node as (...args: unknown[]) => unknown)(arg, "X2"))]];
  }
  return Object.entries(node as Record<string, unknown>).flatMap(([key, child]) => texts(child, `${path}.${key}`));
}

describe("dictionaries", () => {
  it("en has exactly the keys of ja, including list items", () => {
    expect(texts(en).map(([path]) => path)).toEqual(texts(ja).map(([path]) => path));
  });

  it("en contains no Japanese characters", () => {
    expect(texts(en).filter(([, text]) => JAPANESE.test(text))).toEqual([]);
  });

  it("en leaves nothing blank that ja fills in", () => {
    const filled = new Set(texts(ja).filter(([, text]) => text !== "").map(([path]) => path));
    expect(texts(en).filter(([path, text]) => filled.has(path) && text.trim() === "")).toEqual([]);
  });

  it("en keeps every argument that ja shows", () => {
    const english = new Map(texts(en));
    const missing = texts(ja).filter(([path, text]) => ["X1", "X2"].some((x) => text.includes(x) && !english.get(path)?.includes(x)));
    expect(missing).toEqual([]);
  });

  it("en names each alert level the same way everywhere", () => {
    expect([en.kpi.caution.title, en.level.caution]).toEqual([en.category.caution, en.category.caution]);
    expect([en.kpi.priority.title, en.level.priority, en.ui.priorityTag]).toEqual(Array(3).fill(en.category.priority));
    // "Check" từng là tên mức 要確認; còn sót trong câu của trang ngưỡng là hai màn gọi khác nhau.
    expect(texts(en.settings).filter(([, text]) => /\bCheck\b/.test(text))).toEqual([]);
  });

  it("formats dates per language", () => {
    expect(ja.time.date(SAMPLE_DATE)).toBe("2026 年 12 月 28 日（月）");
    expect(en.time.date(SAMPLE_DATE)).toBe("Mon, Dec 28, 2026");
  });
});

describe("labels per language", () => {
  it("relative time, posture and GPS line", () => {
    const location = { lat: 35.6, lng: 140, source: "device" as const, updatedAt: 0, areaId: "a1", lastKnownAreaId: "a1" };
    expect(relativeTime(0, 5 * 60_000, ja)).toBe("5 分前");
    expect(relativeTime(0, 5 * 60_000, en)).toBe("5 min ago");
    expect(postureLabel(2, en)).toBe("Face up");
    expect(postureLabel(255, en)).toBe("—");
    expect(gpsText(location, 20_000, ja)).toBe("GPS 更新 20 秒前・端末 GPS");
    expect(gpsText(location, 20_000, en)).toBe("GPS updated 20 sec ago · phone GPS");
  });
});

describe("names stored per language", () => {
  it("falls back to Japanese when the English name is missing or blank", () => {
    expect(localize({ ja: "管理棟", en: "Administration building" }, "en")).toBe("Administration building");
    expect(localize({ ja: "管理棟" }, "en")).toBe("管理棟");
    expect(localize({ ja: "管理棟", en: "  " }, "en")).toBe("管理棟");
    expect(localize({ ja: "管理棟", en: "Administration building" }, "ja")).toBe("管理棟");
  });

  it("builds the area code from its number", () => {
    expect(localizeAreas(AREAS, "ja", ja)[0]).toEqual({ id: "a1", code: "エリア 1", name: "屋外作業場" });
    expect(localizeAreas(AREAS, "en", en)[0]).toEqual({ id: "a1", code: "Area 1", name: "Outdoor work area" });
  });

  it("demo areas and place show no Japanese in English mode", () => {
    const shown = [...localizeAreas(AREAS, "en", en).flatMap((a) => [a.code, a.name]), localize(OPERATION.centerLabel, "en")];
    expect(shown.filter((text) => JAPANESE.test(text))).toEqual([]);
  });
});

describe("stored language", () => {
  it("keeps a known language and falls back to Japanese otherwise", () => {
    expect(toLang("en")).toBe("en");
    expect(toLang("ja")).toBe("ja");
    expect(toLang(undefined)).toBe("ja");
    expect(toLang("vi")).toBe("ja");
  });
});

describe("language kept across reloads", () => {
  let saved: Map<string, string>;

  /** Nạp lại module store = tải lại trang; dữ liệu trong `saved` còn nguyên. */
  async function reload() {
    vi.resetModules();
    return (await import("../store/lang")).useLang;
  }

  beforeEach(() => {
    saved = new Map();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => saved.get(key) ?? null,
        setItem: (key: string, value: string) => void saved.set(key, value),
        removeItem: (key: string) => void saved.delete(key),
      },
    });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it("starts in Japanese, then restores the chosen language", async () => {
    const first = await reload();
    expect(first.getState().lang).toBe("ja");
    first.getState().setLang("en");
    expect((await reload()).getState().lang).toBe("en");
  });

  it("falls back to Japanese when the stored language is unknown", async () => {
    saved.set("vb-lang", JSON.stringify({ state: { lang: "vi" }, version: 0 }));
    expect((await reload()).getState().lang).toBe("ja");
  });
});
