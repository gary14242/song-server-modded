/* ==========================================================================
   Zero-dependency GFM Markdown Renderer for 松服 Wiki
   Supports headings + slug IDs, tables, fenced code blocks, GitHub alerts,
   nested lists, inline formatting, links, images, and horizontal rules.
   ========================================================================== */
(function (global) {
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slugify(text, seen) {
    const base = text
      .trim()
      .toLowerCase()
      .replace(/[`*_~[\]()]/g, "")
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") || "section";
    let slug = base;
    let i = 2;
    while (seen.has(slug)) {
      slug = base + "-" + i++;
    }
    seen.add(slug);
    return slug;
  }

  function renderInline(text) {
    const tokens = [];
    let out = text.replace(/`([^`]+)`/g, (_, code) => {
      const idx = tokens.length;
      tokens.push("<code>" + escapeHtml(code) + "</code>");
      return "\u0000CODE" + idx + "\u0000";
    });

    out = escapeHtml(out);

    // Images ![alt](src)
    out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, alt, src, title) => {
      const safeSrc = src.replace(/^javascript:/i, "");
      const t = title ? ` title="${title}"` : "";
      return `<img src="${safeSrc}" alt="${alt}"${t} loading="lazy" />`;
    });

    // Links [label](href)
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const safeHref = href.replace(/^javascript:/i, "");
      const isExternal = /^https?:\/\//i.test(safeHref);
      const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${safeHref}"${attrs}>${label}</a>`;
    });

    // Bold, Italic, Strikethrough
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/__([^_]+)__/g, "<strong>$1</strong>");
    out = out.replace(/~~([^~]+)~~/g, "<del>$1</del>");
    out = out.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");

    out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function splitTableRow(line) {
    return line
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());
  }

  function isTableDivider(line) {
    return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
  }

  function parseMarkdown(md) {
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const headings = [];
    const seenSlugs = new Set();
    const html = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Blank line
      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      // Fenced code block ```lang
      const fenceMatch = line.match(/^```([\w-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || "text";
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // skip closing fence
        const codeText = codeLines.join("\n");
        html.push(
          `<div class="code-block">` +
            `<div class="code-block-header"><span>${escapeHtml(lang)}</span><button type="button" class="code-copy-btn" data-copy-code>複製</button></div>` +
            `<pre><code>${escapeHtml(codeText)}</code></pre>` +
          `</div>`
        );
        continue;
      }

      // Collapsible <details> / <summary> block (standard GFM)
      const detailsMatch = line.match(/^\s*<details(\s+open)?>\s*$/i);
      if (detailsMatch) {
        const isOpen = Boolean(detailsMatch[1]);
        const innerLines = [];
        let summaryText = "展開詳細內容";
        i++;
        while (i < lines.length && !/^\s*<\/details>\s*$/i.test(lines[i])) {
          const sumMatch = lines[i].match(/^\s*<summary>(.*?)<\/summary>\s*$/i);
          if (sumMatch && innerLines.length === 0) {
            summaryText = sumMatch[1].trim();
          } else {
            innerLines.push(lines[i]);
          }
          i++;
        }
        i++; // skip </details>
        const innerHtml = parseMarkdown(innerLines.join("\n")).html;
        html.push(
          `<details class="doc-details"${isOpen ? " open" : ""}>` +
            `<summary>${renderInline(summaryText)}</summary>` +
            `<div class="doc-details-body">${innerHtml}</div>` +
          `</details>`
        );
        continue;
      }

      // Headings
      const headingMatch = line.match(/^(#{1,4})\s+(.+?)\s*#*$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const rawText = headingMatch[2];
        const plainText = rawText.replace(/`([^`]+)`/g, "$1").replace(/[*_~]/g, "");
        const id = slugify(plainText, seenSlugs);
        if (level === 2 || level === 3) {
          headings.push({ level, text: plainText, id });
        }
        html.push(`<h${level} id="${id}">${renderInline(rawText)}</h${level}>`);
        i++;
        continue;
      }

      // Horizontal rule
      if (/^(\s*[-*_]\s*){3,}$/.test(line)) {
        html.push("<hr />");
        i++;
        continue;
      }

      // Blockquote or GitHub Callout (> [!NOTE], > [!TIP], > [!WARNING], > [!CAUTION], > [!IMPORTANT])
      if (/^>\s?/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        const first = quoteLines[0] ? quoteLines[0].trim() : "";
        const calloutMatch = first.match(/^\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]$/i);
        if (calloutMatch) {
          const kind = calloutMatch[1].toLowerCase();
          const labelMap = {
            note: "說明",
            tip: "小提示",
            important: "重要提醒",
            warning: "注意事項",
            caution: "禁止與警示"
          };
          const cls = kind === "warning" ? "callout-warning" : kind === "tip" ? "callout-tip" : kind === "caution" ? "callout-caution" : "";
          const inner = parseMarkdown(quoteLines.slice(1).join("\n")).html;
          html.push(`<div class="callout ${cls}"><div class="callout-title">${labelMap[kind] || kind}</div>${inner}</div>`);
        } else {
          const inner = parseMarkdown(quoteLines.join("\n")).html;
          html.push(`<blockquote>${inner}</blockquote>`);
        }
        continue;
      }

      // GFM Table
      if (line.includes("|") && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
        const headers = splitTableRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && !/^\s*$/.test(lines[i])) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join("")}</tr></thead>`;
        const tbody = `<tbody>${rows
          .map((r) => `<tr>${headers.map((_, idx) => `<td>${renderInline(r[idx] || "")}</td>`).join("")}</tr>`)
          .join("")}</tbody>`;
        html.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
        continue;
      }

      // Unordered / Ordered Lists (supports 1 level of nesting cleanly)
      if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
        const listItems = [];
        const ordered = /^\s*\d+\.\s+/.test(line);
        const tag = ordered ? "ol" : "ul";
        while (i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])) {
          const itemLine = lines[i];
          const indent = itemLine.match(/^(\s*)/)[1].length;
          const content = itemLine.replace(/^\s*([-*+]|\d+\.)\s+/, "");
          if (indent >= 2 && listItems.length > 0) {
            listItems[listItems.length - 1].children.push(content);
          } else {
            listItems.push({ text: content, children: [] });
          }
          i++;
        }
        const itemsHtml = listItems
          .map((item) => {
            const sub = item.children.length
              ? `<ul>${item.children.map((c) => `<li>${renderInline(c)}</li>`).join("")}</ul>`
              : "";
            return `<li>${renderInline(item.text)}${sub}</li>`;
          })
          .join("");
        html.push(`<${tag}>${itemsHtml}</${tag}>`);
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (
        i < lines.length &&
        !/^\s*$/.test(lines[i]) &&
        !/^(#{1,4}\s+|```|>|(\s*[-*_]\s*){3,}$|\s*([-*+]|\d+\.)\s+|\s*<details(\s+open)?>\s*$)/i.test(lines[i]) &&
        !(lines[i].includes("|") && i + 1 < lines.length && isTableDivider(lines[i + 1]))
      ) {
        paraLines.push(lines[i].trim());
        i++;
      }
      if (paraLines.length) {
        html.push(`<p>${renderInline(paraLines.join("<br />"))}</p>`);
      } else {
        i++;
      }
    }

    return { html: html.join("\n"), headings };
  }

  global.SongMarkdown = { parse: parseMarkdown };
})(window);
