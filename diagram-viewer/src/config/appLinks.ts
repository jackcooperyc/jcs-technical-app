/** Local dev origins for sibling consumer apps (see repo README). */
export const LOCAL_APP_ORIGINS = {
  budbook: "http://localhost:3010",
  budbeat: "http://localhost:3002",
} as const;

/** Production app entry points linked from the sidebar. */
export const PRODUCTION_APP_LINKS = {
  budbook: "https://budbook.base44.app",
  budbeat: "https://arch-investors-hurricane-contributor.trycloudflare.com/budbeat-app",
} as const;

export type LinkedConsumerApp = keyof typeof PRODUCTION_APP_LINKS;

export function resolveAppLink(app: LinkedConsumerApp): string {
  if (import.meta.env.DEV) {
    return app === "budbook"
      ? `${LOCAL_APP_ORIGINS.budbook}/budbook-app/?mock=1`
      : `${LOCAL_APP_ORIGINS.budbeat}/budbeat-app`;
  }
  return PRODUCTION_APP_LINKS[app];
}
