const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

const formatInline = (value: string) => escapeHtml(value)
  .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>');

export function formatDescription(text: string, compact = false) {
  const lines = text.trim().split(/\r?\n/);

  if (compact) {
    return lines.map((line) => {
      const bullet = line.match(/^\s*[-*]\s+(.+)$/);
      return bullet ? `• ${formatInline(bullet[1])}` : formatInline(line);
    }).join('<br />');
  }

  return text.trim().split(/\r?\n\s*\r?\n/).map((block) => {
    const blockLines = block.split(/\r?\n/);
    if (blockLines.every((line) => /^\s*[-*]\s+/.test(line))) {
      return `<ul>${blockLines.map((line) => `<li>${formatInline(line.replace(/^\s*[-*]\s+/, ''))}</li>`).join('')}</ul>`;
    }
    return `<p>${blockLines.map(formatInline).join('<br />')}</p>`;
  }).join('');
}
