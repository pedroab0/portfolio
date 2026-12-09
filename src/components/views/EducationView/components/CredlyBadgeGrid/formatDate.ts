import type { Lang } from '@/types/workspace';

export function formatIssuedDate(isoDate: string, lang: Lang): string {
  if (!isoDate) return '';
  const [year, month] = isoDate.split('-');
  if (!year || !month) return isoDate;
  const date = new Date(Number(year), Number(month) - 1, 1);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}
