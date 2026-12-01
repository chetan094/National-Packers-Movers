import { sanitizeUrl } from './sanitize.js';

/**
 * Escapes HTML and converts the project's blog Markdown dialect into safe HTML.
 * Supports callouts (:::info, :::warning), headings, bold/italic/underline/highlight,
 * sanitized links, blockquotes, lists, and paragraphs.
 */
export function renderSafeMarkdown(text) {
  if (!text) return '';

  let html = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  // Callout blocks - run before paragraph splitting
  html = html.replace(/:::info\r?\n([\s\S]*?)\r?\n:::/g, (match, p1) => {
    const cleanContent = p1.trim().replace(/\n/g, '<br />');
    return `<div class="infoCallout">${cleanContent}</div>`;
  });
  html = html.replace(/:::warning\r?\n([\s\S]*?)\r?\n:::/g, (match, p1) => {
    const cleanContent = p1.trim().replace(/\n/g, '<br />');
    return `<div class="warningCallout">${cleanContent}</div>`;
  });

  // Headings
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

  // Inline elements
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/_(.*?)_/g, '<u>$1</u>');
  html = html.replace(/==(.*?)==/g, '<mark class="goldHighlight">$1</mark>');
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, rawHref) => {
    const safeHref = sanitizeUrl(rawHref);
    if (safeHref === '#') {
      return `<span>${label}</span>`;
    }
    const isExternal = /^https?:\/\//i.test(safeHref);
    const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${safeHref}"${targetAttrs} class="blogLink">${label}</a>`;
  });
  html = html.replace(/^&gt; (.*$)/gim, '<blockquote>$1</blockquote>');

  // Bullet Lists
  const lines = html.split('\n');
  let inList = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const itemText = line.substring(2);
      if (!inList) {
        lines[i] = '<ul><li>' + itemText + '</li>';
        inList = true;
      } else {
        lines[i] = '<li>' + itemText + '</li>';
      }
    } else {
      if (inList) {
        lines[i - 1] = lines[i - 1] + '</ul>';
        inList = false;
      }
    }
  }
  if (inList) {
    lines[lines.length - 1] = lines[lines.length - 1] + '</ul>';
  }
  html = lines.join('\n');

  // Paragraphs (skip tags already wrapped)
  html = html
    .split('\n\n')
    .map((p) => {
      const trimmed = p.trim();
      if (!trimmed) return '';
      if (
        trimmed.startsWith('<h1>') ||
        trimmed.startsWith('<h2>') ||
        trimmed.startsWith('<h3>') ||
        trimmed.startsWith('<ul>') ||
        trimmed.startsWith('<blockquote>') ||
        trimmed.startsWith('<div class="infoCallout">') ||
        trimmed.startsWith('<div class="warningCallout">')
      ) {
        return trimmed;
      }
      return `<p>${trimmed.replace(/\n/g, '<br />')}</p>`;
    })
    .join('\n');

  return html;
}
