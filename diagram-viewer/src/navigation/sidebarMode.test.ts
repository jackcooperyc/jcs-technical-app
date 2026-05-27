import { describe, expect, it } from "vitest";
import {
  coerceSidebarModeForViewport,
  cycleSidebarMode,
  readSidebarMode,
  sidebarModeShellClass,
  sidebarToggleIcon,
  sidebarToggleLabel,
} from "./sidebarMode";

describe("sidebarMode", () => {
  it("cycles desktop modes expanded → minimized → collapsed → expanded", () => {
    expect(cycleSidebarMode("expanded", false)).toBe("minimized");
    expect(cycleSidebarMode("minimized", false)).toBe("collapsed");
    expect(cycleSidebarMode("collapsed", false)).toBe("expanded");
  });

  it("toggles only expanded and collapsed on narrow drawer UI", () => {
    expect(cycleSidebarMode("expanded", true)).toBe("collapsed");
    expect(cycleSidebarMode("collapsed", true)).toBe("expanded");
    expect(cycleSidebarMode("minimized", true)).toBe("expanded");
  });

  it("coerces minimized to expanded on narrow viewports", () => {
    expect(coerceSidebarModeForViewport("minimized", true)).toBe("expanded");
    expect(coerceSidebarModeForViewport("collapsed", true)).toBe("collapsed");
    expect(coerceSidebarModeForViewport("expanded", false)).toBe("expanded");
  });

  it("maps shell class names from mode", () => {
    expect(sidebarModeShellClass("minimized")).toBe("shell--sidebar-minimized");
  });

  it("provides toggle labels and icons per mode", () => {
    expect(sidebarToggleLabel("expanded", false)).toContain("Minimize");
    expect(sidebarToggleLabel("minimized", false)).toContain("Collapse");
    expect(sidebarToggleLabel("collapsed", false)).toContain("Expand");
    expect(sidebarToggleIcon("minimized", false)).toBe("▐");
  });

  it("defaults to expanded when storage is empty", () => {
    expect(readSidebarMode()).toBe("expanded");
  });
});
