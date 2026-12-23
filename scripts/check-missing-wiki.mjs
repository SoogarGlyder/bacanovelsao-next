import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, extname, relative, resolve } from 'node:path';
import { WIKI_DATA } from '../src/data/wikiData.js';
import {
  GLOSSARY_DATA,
  IGNORED_GLOSSARY_TERMS,
} from '../src/data/glossaryData.js';

const ROOT_DIR = process.cwd();
const GLOSSARY_DIR = resolve(ROOT_DIR, 'docs/glossary');
const FALLBACK_GLOSSARY_FILE = resolve(ROOT_DIR, 'docs/glossary.md');

const STOPWORDS = new Set([
  'yang', 'dan', 'atau', 'dari', 'pada', 'untuk', 'dengan', 'dalam', 'oleh',
  'saat', 'juga', 'hanya', 'tidak', 'bukan', 'akan', 'telah', 'sudah', 'masih',
  'lebih', 'paling', 'sangat', 'amat', 'agar', 'karena', 'namun', 'tetapi',
  'seperti', 'adalah', 'merupakan', 'menjadi', 'dapat', 'bisa', 'harus',
  'sebagai', 'antara', 'hingga', 'sampai', 'melalui', 'sebelum', 'sesudah',
  'setelah', 'ketika', 'kini', 'pernah', 'sempat', 'seluruh', 'semua', 'setiap',
  'tiap', 'para', 'kaum', 'milik', 'lain', 'lainnya', 'sendiri', 'satu', 'dua',
  'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh',
  'lantai', 'level', 'nama', 'istilah', 'catatan', 'cetak', 'miring', 'tegak',
  'biasa', 'sesuai', 'selaras', 'perkenalan', 'selanjutnya', 'tanda', 'kutip',
  'singkatan', 'kapital', 'populer', 'strong', 'em', 'the', 'and', 'for', 'with',
  'from', 'that', 'this', 'into', 'over', 'under', 'only', 'also', 'after',
  'before', 'about', 'through', 'between', 'while', 'where', 'when', 'which',
  'their', 'there', 'these', 'those', 'awal', 'akhir', 'bagian', 'sisi', 'arah',
  'dekat', 'depan', 'belakang', 'atas', 'bawah', 'luar', 'tengah', 'utara',
  'selatan', 'timur', 'barat', 'baru', 'lama', 'besar', 'kecil', 'tinggi',
  'rendah', 'panjang', 'pendek', 'hitam', 'putih', 'merah', 'biru', 'hijau',
  'kuning', 'perak', 'emas', 'gelap', 'terang', 'pemain', 'karakter', 'orang',
  'punya', 'pakai', 'memakai', 'dipakai', 'digunakan', 'menggunakan', 'memiliki',
  'berupa', 'berisi', 'berbentuk', 'berwarna', 'bernama', 'disebut', 'dipanggil',
  'sebutan', 'julukan', 'versi', 'resmi', 'asli', 'asing', 'bahasa', 'inggris',
  'jepang', 'indonesia', 'gaya', 'bicara', 'aku', 'kau', 'kalian', 'kami', 'saya',
  'anda', 'kita', 'sapaan', 'vol', 'prog', 'ch',
]);

function parseArgs(argv) {
  let fileFilter = null;
  let format = 'json';

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === '--help' || arg === '-h') {
      console.log(
        [
          'Penggunaan:',
          '  node scripts/check-missing-wiki.mjs [--file=<nama-file.md>] [--format=json|text]',
          '',
          'Opsi:',
          '  --file=<nama-file.md>  Pindai satu file Markdown tertentu (di docs/glossary/, docs/, atau path relatif).',
          '  --format=json|text     Format output (default: json).',
          '  -h, --help             Tampilkan bantuan ini.',
        ].join('\n')
      );
      process.exit(0);
    }

    if (arg.startsWith('--file=')) {
      const value = arg.slice('--file='.length).trim();
      if (!value) {
        console.error('[ERROR] Nilai --file= tidak boleh kosong.');
        process.exit(1);
      }
      fileFilter = value;
      continue;
    }

    if (arg === '--file') {
      const next = argv[i + 1]?.trim();
      if (!next || next.startsWith('--')) {
        console.error('[ERROR] Flag --file membutuhkan nilai <nama-file.md>.');
        process.exit(1);
      }
      fileFilter = next;
      i += 1;
      continue;
    }

    if (arg.startsWith('--format=')) {
      const value = arg.slice('--format='.length).trim().toLowerCase();
      if (value !== 'json' && value !== 'text') {
        console.error('[ERROR] Nilai --format harus "json" atau "text".');
        process.exit(1);
      }
      format = value;
      continue;
    }

    console.error(`[ERROR] Argumen tidak dikenal: ${arg}`);
    process.exit(1);
  }

  return { fileFilter, format };
}

function collectMarkdownFilesRecursive(dirPath) {
  if (!existsSync(dirPath)) return [];
  const results = [];
  const entries = readdirSync(dirPath, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  for (const entry of entries) {
    const fullPath = resolve(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFilesRecursive(fullPath));
    } else if (entry.isFile() && extname(entry.name).toLowerCase() === '.md') {
      results.push(fullPath);
    }
  }

  return results;
}

function resolveTargetFiles(fileFilter) {
  if (fileFilter) {
    const candidates = [
      resolve(ROOT_DIR, fileFilter),
      resolve(GLOSSARY_DIR, fileFilter),
      resolve(ROOT_DIR, 'docs', fileFilter),
    ];

    if (!fileFilter.toLowerCase().endsWith('.md')) {
      candidates.push(
        resolve(ROOT_DIR, `${fileFilter}.md`),
        resolve(GLOSSARY_DIR, `${fileFilter}.md`),
        resolve(ROOT_DIR, 'docs', `${fileFilter}.md`)
      );
    }

    for (const candidate of candidates) {
      if (existsSync(candidate) && statSync(candidate).isFile()) {
        return [candidate];
      }
    }

    console.error(
      `[ERROR] File glosarium tidak ditemukan untuk --file=${fileFilter}.\n` +
        'Periksa path di docs/glossary/ atau docs/.'
    );
    process.exit(1);
  }

  const found = [];
  const seen = new Set();

  for (const filePath of collectMarkdownFilesRecursive(GLOSSARY_DIR)) {
    if (!seen.has(filePath)) {
      seen.add(filePath);
      found.push(filePath);
    }
  }

  if (existsSync(FALLBACK_GLOSSARY_FILE) && statSync(FALLBACK_GLOSSARY_FILE).isFile()) {
    if (!seen.has(FALLBACK_GLOSSARY_FILE)) {
      seen.add(FALLBACK_GLOSSARY_FILE);
      found.push(FALLBACK_GLOSSARY_FILE);
    }
  }

  return found;
}

function stripMarkdown(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\\\|/g, '|')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeKey(text) {
  if (typeof text !== 'string') return '';
  return stripMarkdown(text)
    .replace(/[“”„‟]/g, '"')
    .replace(/[‘’‚‛]/g, "'")
    .replace(/^["'`[\]()\s]+|["'`[\]()\s]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function deduplicateSlashDisplay(text) {
  const cleaned = stripMarkdown(text);
  if (!cleaned.includes('/')) return cleaned;

  const seen = new Set();
  const uniqueParts = [];
  for (const part of cleaned.split(/\s*\/\s*/)) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const key = normalizeKey(trimmed);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    uniqueParts.push(trimmed);
  }
  return uniqueParts.join(' / ') || cleaned;
}

function splitSlashVariants(raw) {
  const cleaned = stripMarkdown(raw);
  if (!cleaned) return [];

  const parts = cleaned
    .split(/\s*\/\s*/)
    .map((part) => part.trim())
    .filter(Boolean);

  const variants = new Set();
  const fullNormalized = normalizeKey(cleaned);
  if (fullNormalized) variants.add(fullNormalized);

  for (const part of parts) {
    const norm = normalizeKey(part);
    if (norm) variants.add(norm);

    // Ekstrak bentuk di dalam dan di luar tanda kurung, mis. "Kirito (Kirigaya Kazuto)" atau "Katana (*skill*)"
    const parenMatch = part.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
    if (parenMatch) {
      const outside = normalizeKey(parenMatch[1]);
      const inside = normalizeKey(parenMatch[2]);
      if (outside && outside.length >= 2) variants.add(outside);
      if (
        inside &&
        inside.length >= 3 &&
        !['skill', 'gondola', 'button', 'tab', 'kasino', 'perintah kristal', 'pemrograman', 'glass'].includes(inside)
      ) {
        variants.add(inside);
      }
    }
  }

  return Array.from(variants);
}

function splitMarkdownTableRow(line) {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|')) return null;

  const cells = [];
  let current = '';
  let inCode = false;

  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === '\\' && trimmed[i + 1] === '|') {
      current += '|';
      i += 1;
      continue;
    }
    if (ch === '`') {
      inCode = !inCode;
      current += ch;
      continue;
    }
    if (ch === '|' && !inCode) {
      cells.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());

  // Buang elemen kosong paling awal dan akhir akibat pipe tepi `| ... |`
  if (cells.length > 0 && cells[0] === '') cells.shift();
  if (cells.length > 0 && cells[cells.length - 1] === '') cells.pop();

  return cells;
}

function isSeparatorRow(cells) {
  if (!Array.isArray(cells) || cells.length === 0) return false;
  return cells.every((cell) => /^:?-{2,}:?$/.test(cell.replace(/\s+/g, '')));
}

function inferCategory(section, originalTerm, translatedTerm, notes) {
  const sec = (section || '').toLowerCase();
  const combined = `${originalTerm} ${translatedTerm} ${notes}`.toLowerCase();

  if (sec.includes('tokoh') || sec.includes('karakter') || sec.includes('character')) {
    return 'Karakter';
  }
  if (sec.includes('perangkat keras') || sec.includes('teknologi') || sec.includes('sistem')) {
    return 'Sistem';
  }
  if (sec.includes('dunia') || sec.includes('tempat') || sec.includes('organisasi') || sec.includes('lokasi')) {
    if (/\b(guild|brigade|pasukan|keluarga|perusahaan|aliansi|tim|squad|knights|force|alliance|org)\b/i.test(combined)) {
      return 'Organisasi';
    }
    return 'Lokasi';
  }
  if (sec.includes('skill') || sec.includes('monster') || sec.includes('bos')) {
    if (/\b(sword skill|extra skill|skill mod|taunt skill|kategori \*?skill|\*skill\*|teknik tempur)\b/i.test(combined)) {
      return 'Skill';
    }
    return 'Lainnya';
  }
  if (/\b(item|pedang|rapier|kapak|belati|tombak|perisai|zirah|mantel|jubah|cincin|sepatu|kristal|ramuan|potion|gondola|senjata|kunci|koin|material|drop)\b/i.test(combined)) {
    return 'Item';
  }
  if (/\b(ui|tombol|jendela|notifikasi|sistem|debuff|buff|status|mekanik|server|menu|kursor|mode)\b/i.test(combined)) {
    return 'Sistem';
  }
  return 'Lainnya';
}

function computeRowHash(originalTerm, translatedTerm, rawNotes) {
  return createHash('sha1')
    .update(`${originalTerm}||${translatedTerm}||${rawNotes}`)
    .digest('hex')
    .slice(0, 12);
}

function parseMarkdownGlossary(filePath) {
  const relPath = relative(ROOT_DIR, filePath);
  const content = readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  const entries = [];
  let currentSection = basename(filePath, '.md');
  let inCodeFence = false;
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (/^```/.test(trimmed)) {
      inCodeFence = !inCodeFence;
      i += 1;
      continue;
    }
    if (inCodeFence) {
      i += 1;
      continue;
    }

    // 1. Heading (## Section atau ###/#### Entri)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = stripMarkdown(headingMatch[2]);

      if (level <= 2) {
        currentSection = headingText;
        i += 1;
        continue;
      }

      // Level 3/4: cek apakah diikuti paragraf deskripsi (bukan langsung tabel/list/heading lain)
      let j = i + 1;
      const bodyLines = [];
      let isContainerHeading = false;

      while (j < lines.length) {
        const nextTrimmed = lines[j].trim();
        if (!nextTrimmed) {
          j += 1;
          continue;
        }
        if (/^#{1,4}\s+/.test(nextTrimmed)) {
          break;
        }
        if (nextTrimmed.startsWith('|') || /^[-*+]\s+/.test(nextTrimmed)) {
          if (bodyLines.length === 0) {
            isContainerHeading = true;
          }
          break;
        }
        if (!nextTrimmed.startsWith('>')) {
          bodyLines.push(nextTrimmed);
        }
        j += 1;
      }

      if (isContainerHeading || bodyLines.length === 0) {
        currentSection = headingText;
        i += 1;
        continue;
      }

      const rawNotes = bodyLines.join(' ');
      const parenMatch = headingText.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
      const translatedTerm = parenMatch ? parenMatch[1].trim() : headingText;
      const originalTerm = parenMatch ? parenMatch[2].trim() : headingText;

      entries.push({
        sourceFile: relPath,
        line: i + 1,
        format: 'heading',
        section: currentSection,
        originalTerm,
        translatedTerm,
        rawNotes,
        notes: stripMarkdown(rawNotes),
        sourceHash: computeRowHash(originalTerm, translatedTerm, rawNotes),
        suggestedCategory: inferCategory(currentSection, originalTerm, translatedTerm, rawNotes),
      });

      i = j;
      continue;
    }

    // 2. Tabel Markdown
    if (trimmed.startsWith('|') && i + 1 < lines.length) {
      const headerCells = splitMarkdownTableRow(trimmed);
      const nextCells = splitMarkdownTableRow(lines[i + 1].trim());

      if (headerCells && nextCells && isSeparatorRow(nextCells)) {
        const headersLower = headerCells.map((h) => stripMarkdown(h).toLowerCase());
        const colCount = headerCells.length;
        i += 2;

        while (i < lines.length && lines[i].trim().startsWith('|')) {
          const rowLineNumber = i + 1;
          const cells = splitMarkdownTableRow(lines[i].trim());
          i += 1;

          if (!cells || cells.length < 2 || isSeparatorRow(cells)) {
            continue;
          }

          let originalRaw = '';
          let translatedRaw = '';
          let rawNotes = '';

          if (colCount >= 4 && headersLower[2]?.includes('sapaan')) {
            originalRaw = cells[0] || '';
            translatedRaw = cells[1] || cells[0] || '';
            const sapaan = stripMarkdown(cells[2] || '');
            const charNotes = cells.slice(3).join(' | ');
            rawNotes =
              sapaan && sapaan !== '—' && sapaan !== '-'
                ? `Sapaan: ${sapaan}. ${charNotes}`
                : charNotes;
          } else if (colCount >= 3) {
            originalRaw = cells[0] || '';
            translatedRaw = cells[1] || cells[0] || '';
            rawNotes = cells.slice(2).join(' | ');
          } else {
            originalRaw = cells[0] || '';
            translatedRaw = cells[0] || '';
            rawNotes = cells[1] || '';
          }

          const originalTerm = deduplicateSlashDisplay(originalRaw);
          const translatedTerm = deduplicateSlashDisplay(translatedRaw);
          const notes = stripMarkdown(rawNotes);

          if (!originalTerm && !translatedTerm) continue;

          entries.push({
            sourceFile: relPath,
            line: rowLineNumber,
            format: 'table',
            section: currentSection,
            originalTerm: originalTerm || translatedTerm,
            translatedTerm: translatedTerm || originalTerm,
            rawNotes,
            notes,
            sourceHash: computeRowHash(originalTerm, translatedTerm, rawNotes),
            suggestedCategory: inferCategory(currentSection, originalTerm, translatedTerm, rawNotes),
          });
        }
        continue;
      }
    }

    // 3. Daftar Bullet (- **Term** (Original): Deskripsi  atau  - **Term** — Deskripsi)
    const bulletMatch = trimmed.match(/^[-*+]\s+(.+)$/);
    if (bulletMatch) {
      const body = bulletMatch[1].trim();
      const splitMatch =
        body.match(/^(\*\*[^*]+\*\*(?:\s*\([^)]+\))?)\s*(?::|—|–|\s+-\s+)\s*(.+)$/) ||
        body.match(/^([^:—–\n]{2,80}?)\s*(?::|—|–)\s+(.+)$/);

      if (splitMatch) {
        const termPart = stripMarkdown(splitMatch[1]);
        const rawNotes = splitMatch[2].trim();
        const parenMatch = termPart.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
        const translatedTerm = parenMatch ? parenMatch[1].trim() : termPart;
        const originalTerm = parenMatch ? parenMatch[2].trim() : termPart;

        if (translatedTerm && rawNotes) {
          entries.push({
            sourceFile: relPath,
            line: i + 1,
            format: 'bullet',
            section: currentSection,
            originalTerm,
            translatedTerm,
            rawNotes,
            notes: stripMarkdown(rawNotes),
            sourceHash: computeRowHash(originalTerm, translatedTerm, rawNotes),
            suggestedCategory: inferCategory(currentSection, originalTerm, translatedTerm, rawNotes),
          });
        }
      }
      i += 1;
      continue;
    }

    i += 1;
  }

  return entries;
}

function buildLookupIndexes() {
  const ignoredSet = new Set(
    (IGNORED_GLOSSARY_TERMS || [])
      .map((term) => normalizeKey(term))
      .filter(Boolean)
  );

  const wikiIndex = new Map();
  const wikiTextBySlug = new Map();

  for (const [slug, entry] of Object.entries(WIKI_DATA || {})) {
    const keys = new Set();
    keys.add(normalizeKey(slug));
    keys.add(normalizeKey(slug.replace(/-/g, ' ')));

    for (const field of [entry.name, entry.title]) {
      for (const variant of splitSlashVariants(field || '')) {
        keys.add(variant);
      }
    }
    for (const alias of entry.aliases || []) {
      for (const variant of splitSlashVariants(alias)) {
        keys.add(variant);
      }
    }

    for (const key of keys) {
      if (key && !wikiIndex.has(key)) {
        wikiIndex.set(key, slug);
      }
    }

    const combinedWikiText = stripMarkdown(
      [
        slug,
        entry.name,
        entry.title,
        entry.subtitle,
        ...(entry.aliases || []),
        entry.description,
        entry.spoilerDetails,
        entry.glossaryNotes,
        ...(entry.info || []).map((item) => `${item.label} ${item.value}`),
        ...(entry.stats || []).map((item) => `${item.label} ${item.value}`),
        ...(entry.appearances || []).map((item) => item.title),
      ]
        .filter(Boolean)
        .join(' ')
    ).toLowerCase();

    wikiTextBySlug.set(slug, combinedWikiText);
  }

  const glossaryIndex = new Map();
  const glossaryTextById = new Map();

  for (const item of GLOSSARY_DATA || []) {
    const keys = new Set();
    if (item.id) {
      keys.add(normalizeKey(item.id));
      keys.add(normalizeKey(item.id.replace(/-/g, ' ')));
    }
    for (const field of [item.term, item.originalTerm]) {
      for (const variant of splitSlashVariants(field || '')) {
        keys.add(variant);
      }
    }
    for (const alias of item.aliases || []) {
      for (const variant of splitSlashVariants(alias)) {
        keys.add(variant);
      }
    }

    for (const key of keys) {
      if (key && !glossaryIndex.has(key)) {
        glossaryIndex.set(key, item);
      }
    }

    const combinedGlossaryText = stripMarkdown(
      [
        item.id,
        item.term,
        item.originalTerm,
        item.description,
        ...(item.aliases || []),
        ...(item.series || []),
      ]
        .filter(Boolean)
        .join(' ')
    ).toLowerCase();

    glossaryTextById.set(item.id, combinedGlossaryText);
  }

  return {
    ignoredSet,
    wikiIndex,
    wikiTextBySlug,
    glossaryIndex,
    glossaryTextById,
  };
}

function extractInformativeTokens(text) {
  const cleaned = stripMarkdown(text)
    .toLowerCase()
    .replace(/[^a-z0-9'\-\u00c0-\u024f]+/gi, ' ');
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const result = new Set();

  for (const token of tokens) {
    const trimmed = token.replace(/^['-]+|['-]+$/g, '');
    if (trimmed.length < 4) continue;
    if (/^\d+$/.test(trimmed)) continue;
    if (STOPWORDS.has(trimmed)) continue;
    result.add(trimmed);
  }

  return result;
}

function extractNotableHighlights(rawNotes, existingLowerText) {
  const highlights = [];
  const seen = new Set();

  const addCandidate = (candidate) => {
    const cleaned = stripMarkdown(candidate)
      .replace(/^["'`[\]().,;:!?\s]+|["'`[\]().,;:!?\s]+$/g, '')
      .trim();
    if (cleaned.length < 3) return;
    const lower = cleaned.toLowerCase();
    if (STOPWORDS.has(lower)) return;
    if (/^(prog-)?vol-\d+|ch-\d+$/i.test(cleaned)) return;
    if (seen.has(lower)) return;
    if (!existingLowerText.includes(lower)) {
      seen.add(lower);
      highlights.push(cleaned);
    }
  };

  // 1. Istilah yang ditebalkan di catatan Markdown (`**...**`)
  const boldRegex = /\*\*([^*]{2,60})\*\*/g;
  let match;
  while ((match = boldRegex.exec(rawNotes)) !== null) {
    addCandidate(match[1]);
  }

  // 2. Nama diri / frasa kapital multi-kata di catatan (mis. "Doleful Nocturne", "Flag of Valor", "Dataran Verdia")
  const properPhraseRegex = /\b([A-Z][a-zA-Z'’-]+(?:\s+(?:of|the|in|de|da|di|si|sang|van)?\s*[A-Z][a-zA-Z'’-]+)+)\b/g;
  while ((match = properPhraseRegex.exec(stripMarkdown(rawNotes))) !== null) {
    addCandidate(match[1]);
  }

  return highlights.slice(0, 8);
}

function analyzeEntry(entry, indexes) {
  const candidateKeys = Array.from(
    new Set([
      ...splitSlashVariants(entry.originalTerm),
      ...splitSlashVariants(entry.translatedTerm),
    ])
  );

  // 1. Cek daftar abaikan (IGNORED_GLOSSARY_TERMS)
  for (const key of candidateKeys) {
    if (indexes.ignoredSet.has(key)) {
      return { status: 'ignored' };
    }
  }

  // 2. Cek kecocokan di WIKI_DATA & GLOSSARY_DATA
  let matchedWikiSlug = null;
  let matchedGlossaryItem = null;

  for (const key of candidateKeys) {
    if (!matchedWikiSlug && indexes.wikiIndex.has(key)) {
      matchedWikiSlug = indexes.wikiIndex.get(key);
    }
    if (!matchedGlossaryItem && indexes.glossaryIndex.has(key)) {
      matchedGlossaryItem = indexes.glossaryIndex.get(key);
    }
  }

  // Jika matched glossary punya relatedWikiSlug, ikut tautkan wiki-nya
  if (!matchedWikiSlug && matchedGlossaryItem?.relatedWikiSlug && WIKI_DATA[matchedGlossaryItem.relatedWikiSlug]) {
    matchedWikiSlug = matchedGlossaryItem.relatedWikiSlug;
  }

  if (!matchedWikiSlug && !matchedGlossaryItem) {
    return {
      status: 'missing',
      item: {
        source_file: entry.sourceFile,
        line: entry.line,
        section: entry.section,
        suggested_category: entry.suggestedCategory,
        original_term: entry.originalTerm,
        translated_term: entry.translatedTerm,
        notes: entry.notes,
        source_hash: entry.sourceHash,
      },
    };
  }

  // 3. Cek apakah sudah ditandai sinkron via sourceHash
  const wikiObj = matchedWikiSlug ? WIKI_DATA[matchedWikiSlug] : null;
  if (
    (matchedGlossaryItem?.sourceHash && matchedGlossaryItem.sourceHash === entry.sourceHash) ||
    (wikiObj?.sourceHash && wikiObj.sourceHash === entry.sourceHash)
  ) {
    return { status: 'synced' };
  }

  // 4. Bandingkan informasi tambahan dari file .md terhadap data existing
  const existingTextParts = [];
  if (matchedGlossaryItem) {
    existingTextParts.push(indexes.glossaryTextById.get(matchedGlossaryItem.id) || '');
  }
  if (matchedWikiSlug) {
    existingTextParts.push(indexes.wikiTextBySlug.get(matchedWikiSlug) || '');
  }
  const existingLowerText = existingTextParts.join(' ');

  const reasons = [];

  if (matchedWikiSlug && !matchedGlossaryItem) {
    reasons.push('Ada di wikiData.js tetapi belum memiliki entri/tautan di glossaryData.js');
  }

  const missingAliases = candidateKeys.filter(
    (key) => key.length >= 3 && !key.includes('/') && !existingLowerText.includes(key)
  );
  if (missingAliases.length > 0) {
    reasons.push(`Varian istilah belum tercatat: ${missingAliases.slice(0, 5).join(', ')}`);
  }

  const newHighlights = extractNotableHighlights(entry.rawNotes, existingLowerText);
  if (newHighlights.length > 0) {
    reasons.push(`Detail/entitas baru di sumber .md: ${newHighlights.join(', ')}`);
  }

  const sourceTokens = extractInformativeTokens(entry.notes);
  const missingTokens = Array.from(sourceTokens).filter(
    (token) => !existingLowerText.includes(token)
  );
  const missingRatio =
    sourceTokens.size > 0 ? missingTokens.length / sourceTokens.size : 0;

  const hasSubstantialNewInfo =
    (matchedWikiSlug && !matchedGlossaryItem) ||
    newHighlights.length >= 2 ||
    (missingAliases.length > 0 && (newHighlights.length >= 1 || missingTokens.length >= 3)) ||
    (entry.notes.length >= 140 && missingRatio >= 0.45 && missingTokens.length >= 4);

  if (hasSubstantialNewInfo) {
    if (reasons.length === 0) {
      reasons.push(
        `Catatan sumber memiliki informasi tambahan (${missingTokens.length}/${sourceTokens.size} kata kunci baru)`
      );
    }

    return {
      status: 'needs_update',
      item: {
        source_file: entry.sourceFile,
        line: entry.line,
        section: entry.section,
        original_term: entry.originalTerm,
        translated_term: entry.translatedTerm,
        matched_wiki_slug: matchedWikiSlug,
        matched_glossary_id: matchedGlossaryItem ? matchedGlossaryItem.id : null,
        reasons,
        new_highlights: newHighlights,
        source_notes: entry.notes,
        source_hash: entry.sourceHash,
      },
    };
  }

  return { status: 'synced' };
}

function formatTextReport(report) {
  const lines = [];
  lines.push('=== HASIL CEK AUTO-DIFF WIKI & GLOSARIUM ===');
  lines.push(`File dipindai (${report.scanned_files.length}): ${report.scanned_files.join(', ') || '(tidak ada)'}`);
  lines.push(
    `Ringkasan: total=${report.summary.total_source_entries} | belum_ada=${report.summary.missing_count} | perlu_update=${report.summary.needs_update_count} | sinkron=${report.summary.synced_count} | diabaikan=${report.summary.ignored_count}`
  );
  lines.push(
    `Data aktif saat ini: wikiData=${report.summary.wiki_pages_count} halaman | glossaryData=${report.summary.glossary_entries_count} istilah`
  );

  if (report.needs_update_terms.length > 0) {
    lines.push('');
    lines.push(`--- ISTILAH SUDAH ADA TETAPI ADA INFO BARU (${report.needs_update_terms.length}) ---`);
    for (const item of report.needs_update_terms) {
      const target = [
        item.matched_wiki_slug ? `wiki:${item.matched_wiki_slug}` : null,
        item.matched_glossary_id ? `glossary:${item.matched_glossary_id}` : null,
      ]
        .filter(Boolean)
        .join(', ');
      lines.push(
        `• [${item.source_file}:${item.line}] ${item.translated_term} (${item.original_term}) -> ${target}`
      );
      for (const reason of item.reasons) {
        lines.push(`    - ${reason}`);
      }
    }
  }

  if (report.missing_terms.length > 0) {
    lines.push('');
    lines.push(`--- ISTILAH BELUM ADA SAMA SEKALI (${report.missing_terms.length}) ---`);
    const previewLimit = 30;
    for (const item of report.missing_terms.slice(0, previewLimit)) {
      const snippet =
        item.notes.length > 100 ? `${item.notes.slice(0, 97)}...` : item.notes;
      lines.push(
        `• [${item.source_file}:${item.line}] (${item.suggested_category}) ${item.translated_term} | EN: ${item.original_term}${snippet ? ` — ${snippet}` : ''}`
      );
    }
    if (report.missing_terms.length > previewLimit) {
      lines.push(
        `... dan ${report.missing_terms.length - previewLimit} istilah lainnya (gunakan --format=json untuk daftar lengkap).`
      );
    }
  }

  if (report.missing_terms.length === 0 && report.needs_update_terms.length === 0) {
    lines.push('');
    lines.push('Status: 100% SINKRON. Tidak ada istilah baru maupun pembaruan yang tertinggal.');
  }

  return lines.join('\n');
}

function run() {
  const { fileFilter, format } = parseArgs(process.argv.slice(2));
  const targetFiles = resolveTargetFiles(fileFilter);

  const indexes = buildLookupIndexes();
  const missingTerms = [];
  const needsUpdateTerms = [];
  let syncedCount = 0;
  let ignoredCount = 0;
  let totalSourceEntries = 0;

  for (const filePath of targetFiles) {
    const entries = parseMarkdownGlossary(filePath);
    totalSourceEntries += entries.length;

    for (const entry of entries) {
      const result = analyzeEntry(entry, indexes);
      if (result.status === 'ignored') {
        ignoredCount += 1;
      } else if (result.status === 'synced') {
        syncedCount += 1;
      } else if (result.status === 'missing') {
        missingTerms.push(result.item);
      } else if (result.status === 'needs_update') {
        needsUpdateTerms.push(result.item);
      }
    }
  }

  const report = {
    filter_file: fileFilter,
    scanned_files: targetFiles.map((filePath) => relative(ROOT_DIR, filePath)),
    summary: {
      total_source_entries: totalSourceEntries,
      missing_count: missingTerms.length,
      needs_update_count: needsUpdateTerms.length,
      synced_count: syncedCount,
      ignored_count: ignoredCount,
      wiki_pages_count: Object.keys(WIKI_DATA || {}).length,
      glossary_entries_count: (GLOSSARY_DATA || []).length,
    },
    needs_update_terms: needsUpdateTerms,
    missing_terms: missingTerms,
  };

  if (format === 'text') {
    console.log(formatTextReport(report));
  } else {
    console.log(JSON.stringify(report, null, 2));
  }
}

run();
