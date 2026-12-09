import type { ParsedLinkedInExport } from './types.ts';

function parseCsvRows(raw: string): string[][] {
  const input = raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw;
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (inQuotes) {
      if (ch === '"' && input[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"' && cell.length === 0) {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && input[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some((v) => v.length > 0)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    if (row.some((v) => v.length > 0)) rows.push(row);
  }
  return rows;
}

/** Parses RFC-4180 CSV text (BOM, CRLF/LF, quoted commas, multiline fields, escaped quotes). */
export function parseCsv(content: string): Record<string, string>[] {
  const rows = parseCsvRows(content);
  if (rows.length < 2) return [];
  const headers = rows[0].map((header) => header.trim());
  return rows.slice(1).map((values) => {
    const record: Record<string, string> = {};
    for (let i = 0; i < headers.length; i++) {
      if (headers[i]) record[headers[i]] = values[i] ?? '';
    }
    return record;
  });
}

const field = (row: Record<string, string>, key: string): string => (row[key] ?? '').trim();

/** Converts raw LinkedIn CSV texts into a typed export bundle. */
export function parseLinkedInExport(files: {
  positionsCsv?: string;
  recommendationsCsv?: string;
  certificationsCsv?: string;
  skillsCsv?: string;
}): ParsedLinkedInExport {
  return {
    positions: parseCsv(files.positionsCsv ?? '').map((r) => ({
      companyName: field(r, 'Company Name'),
      title: field(r, 'Title'),
      description: field(r, 'Description'),
      location: field(r, 'Location'),
      startedOn: field(r, 'Started On'),
      finishedOn: field(r, 'Finished On'),
    })),
    recommendations: parseCsv(files.recommendationsCsv ?? '').map((r) => ({
      firstName: field(r, 'First Name'),
      lastName: field(r, 'Last Name'),
      company: field(r, 'Company'),
      jobTitle: field(r, 'Job Title'),
      text: field(r, 'Text'),
      creationDate: field(r, 'Creation Date'),
      status: field(r, 'Status'),
    })),
    certifications: parseCsv(files.certificationsCsv ?? '').map((r) => ({
      name: field(r, 'Name'),
      url: field(r, 'Url'),
      authority: field(r, 'Authority'),
      startedOn: field(r, 'Started On'),
      finishedOn: field(r, 'Finished On'),
      licenseNumber: field(r, 'License Number'),
    })),
    skills: parseCsv(files.skillsCsv ?? '')
      .map((r) => field(r, 'Name'))
      .filter(Boolean),
  };
}
