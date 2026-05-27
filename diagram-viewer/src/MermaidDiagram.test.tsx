import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MermaidDiagram } from "./MermaidDiagram";

vi.mock("mermaid", () => ({
  default: {
    initialize: vi.fn(),
    render: vi.fn().mockRejectedValue(new Error("bad chart")),
  },
}));

afterEach(() => {
  cleanup();
});

describe("MermaidDiagram", () => {
  it("shows a render error when Mermaid rejects the chart", async () => {
    render(<MermaidDiagram chart="flowchart TD\nbroken" />);

    expect(await screen.findByText("Mermaid render error")).toBeTruthy();
    expect(screen.getByText("bad chart")).toBeTruthy();
  });
});
