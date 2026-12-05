/* ============================================================
   MYKEL — tiny text-to-PDF typesetter
   Generates a clean, readable PDF in the browser.
   ============================================================ */

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN = 72;
const BODY_SIZE = 11;
const LEADING = 15;
const BODY_TOP = 690;
const BODY_BOTTOM = 72;

function cleanText(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[—–]/g, '-')
    .replace(/…/g, '...')
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, '?');
}

function escapePdf(value) {
  return cleanText(value).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrap(text, width) {
  const out = [];
  const paragraphs = cleanText(text).split(/\r?\n/);
  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) { out.push(''); continue; }
    const words = paragraph.split(/\s+/);
    let line = '';
    for (const word of words) {
      if (!line) { line = word; continue; }
      if ((line + ' ' + word).length <= width) line += ' ' + word;
      else { out.push(line); line = word; }
    }
    if (line) out.push(line);
  }
  return out;
}

function pageContent(lines, { title = '', page = 1, first = false } = {}) {
  const parts = [];
  let y = BODY_TOP;
  if (first && title) {
    const titleLines = wrap(title, 42).slice(0, 3);
    parts.push('BT', '/F1 18 Tf', `${MARGIN} ${y} Td`);
    titleLines.forEach((line, i) => {
      if (i > 0) parts.push('0 -24 Td');
      parts.push(`(${escapePdf(line)}) Tj`);
    });
    parts.push('ET');
    y -= titleLines.length * 24 + 24;
  }
  parts.push('BT', `/F1 ${BODY_SIZE} Tf`, `${MARGIN} ${y} Td`, `${LEADING} TL`);
  lines.forEach((line, i) => {
    if (i > 0) parts.push('T*');
    parts.push(`(${escapePdf(line)}) Tj`);
  });
  parts.push('ET');
  parts.push('BT', '/F1 8 Tf', `${MARGIN} 40 Td`, `(MYKEL / ${page}) Tj`, 'ET');
  return parts.join('\n');
}

export function textToPdfBlob({ title = 'Manuscript', author = 'MYKEL', text = '' } = {}) {
  const allLines = wrap(text, 88);
  const linesPerPage = Math.floor((BODY_TOP - BODY_BOTTOM) / LEADING) - 4;
  const pages = [];
  let index = 0;
  while (index < allLines.length || pages.length === 0) {
    pages.push(allLines.slice(index, index + linesPerPage));
    index += linesPerPage;
  }

  const catalogNo = 1;
  const pagesNo = 2;
  const fontNo = 3;
  const pageNos = pages.map((_, i) => 4 + i * 2);
  const contentNos = pages.map((_, i) => 5 + i * 2);
  const totalObjects = 3 + pages.length * 2;

  const objects = [];
  objects[catalogNo] = `<< /Type /Catalog /Pages ${pagesNo} 0 R >>`;
  objects[pagesNo] = `<< /Type /Pages /Kids [${pageNos.map(n => `${n} 0 R`).join(' ')}] /Count ${pages.length} >>`;
  objects[fontNo] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`;

  pages.forEach((lines, i) => {
    const pageNo = pageNos[i];
    const contentNo = contentNos[i];
    objects[pageNo] = `<< /Type /Page /Parent ${pagesNo} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${fontNo} 0 R >> >> /Contents ${contentNo} 0 R >>`;
    const stream = pageContent(lines, { title, page: i + 1, first: i === 0 });
    objects[contentNo] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  });

  let pdf = '%PDF-1.4\n';
  const offsets = [];
  for (let i = 1; i <= totalObjects; i++) {
    offsets[i] = pdf.length;
    pdf += `${i} 0 obj\n${objects[i] || '<< >>'}\nendobj\n`;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${totalObjects + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= totalObjects; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${totalObjects + 1} /Root ${catalogNo} 0 R /Info << /Title (${escapePdf(title)}) /Author (${escapePdf(author)}) >> >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2500);
}
