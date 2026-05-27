import { describe, expect, it } from "vitest";
import { LOCAL_APP_ORIGINS, PRODUCTION_APP_LINKS, resolveAppLink } from "./appLinks";

describe("appLinks", () => {
  it("defines stable production entry points", () => {
    expect(PRODUCTION_APP_LINKS.budbook).toBe("https://budbook.base44.app");
    expect(PRODUCTION_APP_LINKS.budbeat).toContain("/budbeat-app");
  });

  it("defines pinned local dev ports for sibling apps", () => {
    expect(LOCAL_APP_ORIGINS.budbook).toBe("http://localhost:3010");
    expect(LOCAL_APP_ORIGINS.budbeat).toBe("http://localhost:3002");
  });

  it("resolves localhost links in dev/test", () => {
    expect(resolveAppLink("budbook")).toBe("http://localhost:3010/budbook-app/?mock=1");
    expect(resolveAppLink("budbeat")).toBe("http://localhost:3002/budbeat-app");
  });
});
