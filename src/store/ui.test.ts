import { beforeEach, describe, expect, it } from "vitest";
import { useUi } from "./ui";

describe("expandPanel", () => {
  beforeEach(() => useUi.setState({ collapsed: {} }));

  it("opens a collapsed panel and leaves the others alone", () => {
    useUi.setState({ collapsed: { support: true, map: true } });
    useUi.getState().expandPanel("support");
    expect(useUi.getState().collapsed).toEqual({ support: false, map: true });
  });

  it("keeps an open panel open", () => {
    useUi.getState().expandPanel("support");
    expect(useUi.getState().collapsed.support).toBe(false);
  });
});
