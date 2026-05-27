export type SidebarMode = "expanded" | "minimized" | "collapsed";

export const SIDEBAR_MODE_STORAGE_KEY = "jcs-sidebar-mode";
export const SIDEBAR_OPEN_LEGACY_KEY = "jcs-sidebar-open";

export function readSidebarMode(): SidebarMode {
  try {
    const mode = localStorage.getItem(SIDEBAR_MODE_STORAGE_KEY);
    if (mode === "expanded" || mode === "minimized" || mode === "collapsed") {
      return mode;
    }
    const legacy = localStorage.getItem(SIDEBAR_OPEN_LEGACY_KEY);
    if (legacy === "0") return "collapsed";
    if (legacy === "1") return "expanded";
  } catch {
    /* ignore */
  }
  return "expanded";
}

export function writeSidebarMode(mode: SidebarMode): void {
  try {
    localStorage.setItem(SIDEBAR_MODE_STORAGE_KEY, mode);
  } catch {
    /* ignore */
  }
}

export function cycleSidebarMode(current: SidebarMode, narrowDrawerUi: boolean): SidebarMode {
  if (narrowDrawerUi) {
    return current === "expanded" ? "collapsed" : "expanded";
  }
  if (current === "expanded") return "minimized";
  if (current === "minimized") return "collapsed";
  return "expanded";
}

export function coerceSidebarModeForViewport(mode: SidebarMode, narrowDrawerUi: boolean): SidebarMode {
  if (narrowDrawerUi && mode === "minimized") return "expanded";
  return mode;
}

export function sidebarModeShellClass(mode: SidebarMode): string {
  return `shell--sidebar-${mode}`;
}

export function isSidebarCollapsed(mode: SidebarMode): boolean {
  return mode === "collapsed";
}

export function isSidebarExpanded(mode: SidebarMode): boolean {
  return mode === "expanded";
}

export function sidebarToggleLabel(mode: SidebarMode, narrowDrawerUi: boolean): string {
  if (narrowDrawerUi) {
    return mode === "expanded" ? "Close navigation menu" : "Open navigation menu";
  }
  if (mode === "expanded") return "Minimize navigation menu";
  if (mode === "minimized") return "Collapse navigation menu";
  return "Expand navigation menu";
}

export function sidebarToggleTitle(mode: SidebarMode, narrowDrawerUi: boolean): string {
  if (narrowDrawerUi) {
    return mode === "expanded" ? "Hide navigation panel" : "Show navigation panel";
  }
  if (mode === "expanded") return "Minimize to logo rail";
  if (mode === "minimized") return "Fully hide navigation";
  return "Show full navigation";
}

export function sidebarToggleIcon(mode: SidebarMode, narrowDrawerUi: boolean): string {
  if (narrowDrawerUi) {
    return mode === "expanded" ? "◀" : "▶";
  }
  if (mode === "expanded") return "◀";
  if (mode === "minimized") return "▐";
  return "▶";
}
