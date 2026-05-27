import { describe, expect, it } from "vitest";
import { filterMarkdownSections, splitMarkdownIntoSections } from "./sections";

describe("markdown sections", () => {
  it("splits markdown at h1-h3 headings and preserves overview content", () => {
    const sections = splitMarkdownIntoSections(
      ["Intro text", "# One", "A", "## Two", "B", "#### Deep", "C"].join("\n"),
    );

    expect(sections).toHaveLength(3);
    expect(sections.map((section) => section.title)).toEqual(["Overview", "One", "Two"]);
    expect(sections[0]).toMatchObject({
      level: 0,
      markdown: "Intro text",
      searchableText: "intro text",
    });
    expect(sections[2].markdown).toContain("#### Deep");
  });

  it("filters against precomputed lowercase searchable text", () => {
    const sections = splitMarkdownIntoSections(["# Alpha", "Needle", "# Beta", "Haystack"].join("\n"));

    expect(filterMarkdownSections(sections, "needle", true).map((section) => section.title)).toEqual([
      "Alpha",
    ]);
    expect(filterMarkdownSections(sections, "missing", true)).toEqual([]);
    expect(filterMarkdownSections(sections, "needle", false)).toHaveLength(2);
  });
});
