export type MarkdownSection = {
  key: string;
  title: string;
  level: number;
  markdown: string;
  searchableText: string;
};

export function splitMarkdownIntoSections(source: string): MarkdownSection[] {
  const lines = source.split("\n");
  const sections: MarkdownSection[] = [];

  let buf: string[] = [];
  let currentTitle = "Overview";
  let currentLevel = 0;
  let index = 0;

  const flush = () => {
    const markdown = buf.join("\n").trim();
    if (!markdown) return;
    sections.push({
      key: `${index++}-${currentLevel}-${currentTitle}`,
      title: currentTitle,
      level: currentLevel,
      markdown,
      searchableText: markdown.toLowerCase(),
    });
  };

  for (const line of lines) {
    const heading = line.match(/^(#{1,3})\s+(.+?)\s*$/);
    if (heading) {
      flush();
      buf = [line];
      currentLevel = heading[1].length;
      currentTitle = heading[2];
      continue;
    }
    buf.push(line);
  }
  flush();

  return sections;
}

export function filterMarkdownSections(
  sections: MarkdownSection[],
  query: string,
  enabled: boolean,
): MarkdownSection[] {
  const q = query.trim().toLowerCase();
  if (!enabled || q.length === 0) return sections;
  return sections.filter((section) => section.searchableText.includes(q));
}
