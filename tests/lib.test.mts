import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getContrastRatio, getWcagGrade } from '../src/lib/color/contrast.ts';
import { parseCredlyBadges } from '../src/lib/credly/parser.ts';
import { formatCompactDownloads, formatCompactNumber } from '../src/lib/downloads/formatters.ts';
import { REGEX_FORMATTED_CNPJ, REGEX_NON_ALPHANUMERIC } from '../src/lib/cnpj/constants.ts';

describe('color/contrast', () => {
  it('computes WCAG 2.1 contrast ratios and grades accurately', () => {
    assert.equal(getContrastRatio('#F8F8F2', '#000000'), 19.7);
    assert.equal(getWcagGrade(19.7), 'AAA');
    assert.equal(getContrastRatio('#000000', '#000000'), 1);
    assert.equal(getWcagGrade(1), 'Fail');
  });

  it('rejects invalid hex strings instead of coercing to black', () => {
    assert.throws(() => getContrastRatio('invalid', '#000000'), RangeError);
    assert.throws(() => getContrastRatio('#12345678', '#000000'), RangeError);
  });

  it('truncates instead of rounding up across WCAG AA boundary', () => {
    assert.equal(getWcagGrade(4.4), 'AA Large');
    assert.equal(getWcagGrade(4.5), 'AA');
  });
});

describe('cnpj/constants', () => {
  it('strips underscores and rejects underscore-formatted masks', () => {
    assert.equal('11_222_333/0001-81'.replace(REGEX_NON_ALPHANUMERIC, ''), '11222333000181');
    assert.equal(REGEX_FORMATTED_CNPJ.test('__.___.___/____-__'), false);
    assert.equal(REGEX_FORMATTED_CNPJ.test('12.ABC.345/01DE-35'), true);
  });
});

describe('downloads/formatters', () => {
  it('avoids 1000.0k boundary bug and guards invalid numbers', () => {
    assert.equal(formatCompactNumber(999_950), '1.0M');
    assert.equal(formatCompactDownloads(999_950), '1.0M dl');
    assert.equal(formatCompactNumber(3788), '3.8k');
    assert.equal(formatCompactNumber(-10), '0');
    assert.equal(formatCompactNumber(Number.NaN), '0');
  });
});

describe('credly/parser', () => {
  it('filters PWID codes, validates https image URLs, encodes IDs, and sorts newest first', () => {
    const badges = parseCredlyBadges([
      null as unknown as never,
      {
        id: 'badge 1',
        state: 'accepted',
        issued_at_date: '2024-01-10',
        badge_template: {
          name: 'Older Badge',
          image_url: 'javascript:alert(1)',
          skills: [{ name: 'PWID-1234' }, { name: 'React' }],
        },
      },
      {
        id: 'badge-2',
        state: 'accepted',
        issued_at_date: '2025-05-01',
        badge_template: {
          name: 'Newer Badge',
          image_url: 'https://images.credly.com/images/test.png',
          skills: [{ name: 'TypeScript' }],
        },
      },
    ]);

    assert.equal(badges.length, 2);
    assert.equal(badges[0].id, 'badge-2');
    assert.equal(badges[0].imageUrl, 'https://images.credly.com/images/test.png');
    assert.equal(badges[1].imageUrl, '');
    assert.equal(badges[1].publicUrl, 'https://www.credly.com/badges/badge%201/public_url');
    assert.deepEqual(badges[1].skills, ['React']);
  });
});
