/** Lightweight markdown-ish to HTML for service long descriptions. */
export function longDescriptionToHtml(src: string): string {
  const lines = src.split('\n');
  let html = '';
  let inP = false;
  const closeP = () => {
    if (inP) {
      html += '</p>';
      inP = false;
    }
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      closeP();
      continue;
    }
    if (line.startsWith('### ')) {
      closeP();
      html += `<h3>${escapeHtml(line.slice(4))}</h3>`;
      continue;
    }
    if (line.startsWith('## ')) {
      closeP();
      html += `<h2>${escapeHtml(line.slice(3))}</h2>`;
      continue;
    }
    if (!inP) {
      html += '<p>';
      inP = true;
    } else {
      html += ' ';
    }
    html += inlineMd(line);
  }
  closeP();
  return html;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}

function inlineMd(s: string): string {
  let out = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = escapeHtml(out).replace(/&lt;strong&gt;/g, '<strong>').replace(/&lt;\/strong&gt;/g, '</strong>');
  return out;
}
