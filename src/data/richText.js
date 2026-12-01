/* Converts the small Markdown subset used by this site's local content into
   Contentful Rich Text documents, so the original renderers stay untouched. */

const text = (value, marks = []) => ({
  nodeType: "text",
  value,
  marks,
  data: {},
});

const inlineTokens =
  /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function parseInline(value) {
  const nodes = [];
  let lastIndex = 0;
  const push = (part) => {
    if (part) nodes.push(text(part));
  };

  for (const match of value.matchAll(inlineTokens)) {
    push(value.slice(lastIndex, match.index));
    const token = match[0];

    if (token.startsWith("**")) {
      nodes.push(text(token.slice(2, -2), [{ type: "bold" }]));
    } else if (token.startsWith("`")) {
      nodes.push(text(token.slice(1, -1), [{ type: "code" }]));
    } else if (token.startsWith("[")) {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      nodes.push({
        nodeType: "hyperlink",
        data: { uri: link[2] },
        content: [text(link[1])],
      });
    } else {
      nodes.push(text(token.slice(1, -1), [{ type: "italic" }]));
    }

    lastIndex = match.index + token.length;
  }

  push(value.slice(lastIndex));
  return nodes.length ? nodes : [text("")];
}

const paragraph = (line) => ({
  nodeType: "paragraph",
  data: {},
  content: parseInline(line),
});

const heading = (level, line) => ({
  nodeType: `heading-${level}`,
  data: {},
  content: parseInline(line),
});

export function richTextFromMarkdown(markdown = "") {
  const lines = String(markdown).replace(/\r\n/g, "\n").split("\n");
  const content = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    const fence = trimmed.match(/^(`{3,}|~{3,})(.*)$/);
    if (fence) {
      const marker = fence[1][0];
      const language = fence[2].trim() || "text";
      const code = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith(marker.repeat(3))) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      content.push({
        nodeType: "code",
        data: { language },
        content: [text(code.join("\n"))],
      });
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length === 1 ? 2 : headingMatch[1].length;
      content.push(heading(level, headingMatch[2]));
      index += 1;
      continue;
    }

    if (/^([-*_])\1{2,}$/.test(trimmed)) {
      content.push({ nodeType: "hr", data: {}, content: [] });
      index += 1;
      continue;
    }

    if (trimmed.startsWith("> ")) {
      const quote = [];
      while (index < lines.length && lines[index].trim().startsWith("> ")) {
        quote.push(lines[index].trim().slice(2));
        index += 1;
      }
      content.push({
        nodeType: "blockquote",
        data: {},
        content: [paragraph(quote.join(" "))],
      });
      continue;
    }

    const ordered = /^\d+\.\s+/.test(trimmed);
    const unordered = /^[-*]\s+/.test(trimmed);
    if (ordered || unordered) {
      const items = [];
      const itemPattern = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
      while (index < lines.length && itemPattern.test(lines[index].trim())) {
        const item = lines[index].trim().replace(itemPattern, "");
        items.push({
          nodeType: "list-item",
          data: {},
          content: [paragraph(item)],
        });
        index += 1;
      }
      content.push({
        nodeType: ordered ? "ordered-list" : "unordered-list",
        data: {},
        content: items,
      });
      continue;
    }

    const paragraphLines = [trimmed];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,4})\s|^(`{3,}|~{3,})|^[-*]\s|^\d+\.\s|^>\s|^([-*_])\1{2,}$/.test(
        lines[index].trim()
      )
    ) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }
    content.push(paragraph(paragraphLines.join(" ")));
  }

  return { nodeType: "document", data: {}, content };
}
