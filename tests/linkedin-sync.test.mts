import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import {
  buildCareerFileSource,
  computeLinkedInDiff,
  filterPositionsByPrivacy,
  parseCsv,
  scrubPrivateContacts,
  type ExistingPortfolioSnapshot,
  type LinkedInPositionRow,
  type LinkedInSyncConfig,
  type ParsedLinkedInExport,
} from '../src/lib/linkedinSync/index.ts';

describe('linkedinSync/parseCsv', () => {
  it('parses RFC-4180 quoted fields, multiline descriptions, escaped quotes, and UTF-8 BOM', () => {
    const csv = [
      '\uFEFFCompany Name,Title,Description,Location,Started On,Finished On',
      'Kinvo,Software Developer II,"Line 1, with comma\r\nUsed ""Chain of Responsibility"" pattern.","Salvador, Bahia, Brasil",Apr 2022,Jun 2023',
      'Kivid,"Front-end, Lead","Simple ""quoted"" summary",Remote,Mar 2024,',
      '',
    ].join('\r\n');

    const rows = parseCsv(csv);
    assert.equal(rows.length, 2);
    assert.equal(rows[0]['Company Name'], 'Kinvo');
    assert.equal(
      rows[0].Description,
      'Line 1, with comma\r\nUsed "Chain of Responsibility" pattern.'
    );
    assert.equal(rows[0].Location, 'Salvador, Bahia, Brasil');
    assert.equal(rows[0]['Finished On'], 'Jun 2023');

    assert.equal(rows[1]['Company Name'], 'Kivid');
    assert.equal(rows[1].Title, 'Front-end, Lead');
    assert.equal(rows[1].Description, 'Simple "quoted" summary');
    assert.equal(rows[1]['Finished On'], '');
  });
});

describe('linkedinSync/scrubPrivateContacts', () => {
  it('removes BR/international phone numbers and WhatsApp links while preserving normal copy', () => {
    const raw = [
      'Built 4 core products (Mar 2024 - 2026) with 14 asset types.',
      'Reach me at +55 (82) 99999-1234 or (82) 98888-4321.',
      'WhatsApp: wa.me/5582999991234 or https://api.whatsapp.com/send?phone=5582999991234.',
      'GitHub: https://github.com/pedroab0',
    ].join('\n');

    const scrubbed = scrubPrivateContacts(raw);
    assert.equal(scrubbed.includes('99999-1234'), false);
    assert.equal(scrubbed.includes('98888-4321'), false);
    assert.equal(scrubbed.includes('+55'), false);
    assert.equal(scrubbed.includes('wa.me'), false);
    assert.equal(scrubbed.includes('api.whatsapp.com'), false);
    assert.match(scrubbed, /Mar 2024 - 2026/);
    assert.match(scrubbed, /14 asset types/);
    assert.match(scrubbed, /https:\/\/github\.com\/pedroab0/);
  });
});

describe('linkedinSync/filterPositionsByPrivacy', () => {
  const rows: LinkedInPositionRow[] = [
    {
      companyName: 'Stealth Current Co',
      title: 'Staff Engineer',
      description: 'Current role',
      location: 'Remote',
      startedOn: 'Jan 2026',
      finishedOn: '',
    },
    {
      companyName: 'Secret Bank Holdings',
      title: 'Senior Engineer',
      description: 'Completed confidential role',
      location: 'Remote',
      startedOn: 'Jan 2025',
      finishedOn: 'Dec 2025',
    },
    {
      companyName: 'Kivid',
      title: 'Front-end Developer',
      description: 'Built multi-tenant app. Call +55 (82) 99999-1234',
      location: 'Remote',
      startedOn: 'Mar 2024',
      finishedOn: '',
    },
    {
      companyName: 'Kinvo',
      title: 'Software Developer II',
      description: 'Built portfolio features',
      location: 'Salvador',
      startedOn: 'Apr 2022',
      finishedOn: 'Jun 2023',
    },
  ];

  it('redacts open-ended positions and excluded companies while honoring allowCompanies', () => {
    const config: LinkedInSyncConfig = {
      excludeOpenEndedPositions: true,
      excludeCompanies: ['secret bank'],
      allowCompanies: ['Kivid'],
    };

    const result = filterPositionsByPrivacy(rows, config);
    assert.deepEqual(
      result.allowed.map((r) => r.companyName),
      ['Kivid', 'Kinvo']
    );
    assert.equal(result.allowed[0].description.includes('99999-1234'), false);
    assert.equal(result.redacted.length, 2);
    assert.equal(result.redacted[0].company, 'Stealth Current Co');
    assert.equal(result.redacted[0].reason, 'open-ended-position');
    assert.equal(result.redacted[1].company, 'Secret Bank Holdings');
    assert.equal(result.redacted[1].reason, 'excluded-company');
  });

  it('always redacts excludeCompanies even if also present in allowCompanies', () => {
    const config: LinkedInSyncConfig = {
      excludeOpenEndedPositions: false,
      excludeCompanies: ['kivid'],
      allowCompanies: ['Kivid'],
    };

    const result = filterPositionsByPrivacy(rows, config);
    assert.equal(result.allowed.some((r) => r.companyName === 'Kivid'), false);
    assert.equal(
      result.redacted.some((r) => r.company === 'Kivid' && r.reason === 'excluded-company'),
      true
    );
  });
});

describe('linkedinSync/computeLinkedInDiff', () => {
  it('deduplicates existing companies, recommendations, certs, and aliased skills', () => {
    const parsed: ParsedLinkedInExport = {
      positions: [
        {
          companyName: 'Kinvo',
          title: 'Software Developer II',
          description: 'Existing role',
          location: 'Salvador',
          startedOn: 'Apr 2022',
          finishedOn: 'Jun 2023',
        },
        {
          companyName: 'New Studio',
          title: 'Lead Frontend',
          description: 'Shipped design system',
          location: 'Remote',
          startedOn: 'Jul 2023',
          finishedOn: 'Feb 2024',
        },
        {
          companyName: 'Undisclosed Co',
          title: 'Principal Engineer',
          description: 'Current undisclosed',
          location: 'Remote',
          startedOn: 'Jan 2026',
          finishedOn: '',
        },
      ],
      recommendations: [
        {
          firstName: 'Jose',
          lastName: 'Zay',
          company: 'Labchecap',
          jobTitle: 'Dev',
          text: 'Existing rec',
          creationDate: '05/07/25',
          status: 'VISIBLE',
        },
        {
          firstName: 'Maria',
          lastName: 'Silva',
          company: 'New Studio',
          jobTitle: 'EM',
          text: 'Great engineer! Ping wa.me/5582999990000',
          creationDate: '02/01/26',
          status: 'VISIBLE',
        },
        {
          firstName: 'Hidden',
          lastName: 'Person',
          company: 'Other',
          jobTitle: 'PM',
          text: 'Should be ignored',
          creationDate: '02/01/26',
          status: 'HIDDEN',
        },
        {
          firstName: 'Confidential',
          lastName: 'Colleague',
          company: 'Secret Stealth Employer LLC',
          jobTitle: 'Staff Engineer',
          text: 'Amazing teammate',
          creationDate: '03/01/26',
          status: 'VISIBLE',
        },
      ],
      certifications: [
        {
          name: 'Docker Essentials: A Developer Introduction',
          url: 'https://www.credly.com/badges/123',
          authority: 'IBM',
          startedOn: 'May 2025',
          finishedOn: '',
          licenseNumber: '',
        },
        {
          name: 'Redux + Zustand',
          url: 'https://app.rocketseat.com.br/certificates/abc',
          authority: 'Rocketseat',
          startedOn: 'Jun 2025',
          finishedOn: '',
          licenseNumber: '',
        },
        {
          name: 'AWS Solutions Architect Associate',
          url: 'https://aws.amazon.com/cert/999',
          authority: 'AWS',
          startedOn: 'Jan 2026',
          finishedOn: '',
          licenseNumber: '',
        },
      ],
      skills: ['React.js', 'NextJS', 'Tailwind CSS', 'Docker Swarm', 'Python', 'Rust'],
    };

    const existing: ExistingPortfolioSnapshot = {
      companies: ['Kivid', 'Kinvo', 'CoreBiz'],
      recommendationAuthors: ['José Zay'],
      certificateNames: ['Redux + Zustand'],
      certificateUrls: ['https://app.rocketseat.com.br/certificates/abc'],
      credlyNames: ['Docker Essentials: A Developer Introduction'],
      stackItems: ['React', 'Next.js', 'TailwindCSS', 'Docker & Swarm'],
    };

    const config: LinkedInSyncConfig = {
      excludeOpenEndedPositions: true,
      excludeCompanies: ['Secret Stealth Employer'],
      allowCompanies: [],
    };

    const report = computeLinkedInDiff(parsed, existing, config);
    assert.deepEqual(
      report.newPositions.map((p) => p.companyName),
      ['New Studio']
    );
    assert.equal(report.redactedPositions.length, 1);
    assert.equal(report.redactedPositions[0].reason, 'open-ended-position');

    assert.deepEqual(
      report.newRecommendations.map((r) => `${r.firstName} ${r.lastName}`),
      ['Maria Silva']
    );
    assert.equal(report.newRecommendations[0].text.includes('wa.me'), false);

    // Even when excludeCompanies is empty, recommendations from an open-ended redacted employer must be filtered out
    const stealthReport = computeLinkedInDiff(
      {
        ...parsed,
        recommendations: [
          {
            firstName: 'Alex',
            lastName: 'Stealth',
            company: 'Undisclosed Co',
            jobTitle: 'Manager',
            text: 'Great work!',
            creationDate: '02/01/26',
            status: 'VISIBLE',
          },
        ],
      },
      existing,
      { excludeOpenEndedPositions: true, excludeCompanies: [], allowCompanies: [] }
    );
    assert.deepEqual(stealthReport.newRecommendations, []);

    assert.deepEqual(
      report.newCertifications.map((c) => c.name),
      ['AWS Solutions Architect Associate']
    );

    assert.deepEqual(report.unmappedSkills, ['Python', 'Rust']);
  });
});

describe('linkedinSync/buildCareerFileSource', () => {
  it('generates a valid CareerEntry module with TODO(pt), startDateIso, date override, and scrubbed copy', () => {
    const pos: LinkedInPositionRow = {
      companyName: 'Acme Tech',
      title: 'Senior Frontend Engineer',
      description: 'Led web platform. Contact +55 (82) 99999-1234',
      location: 'Remote',
      startedOn: 'Mar 2024',
      finishedOn: 'Jan 2026',
    };

    const config: LinkedInSyncConfig = {
      excludeOpenEndedPositions: true,
      excludeCompanies: [],
      allowCompanies: [],
      dateOverrides: { 'Acme Tech': 'Mar 2024 – 2026' },
    };

    const built = buildCareerFileSource(pos, config);
    assert.equal(built.slug, 'acme-tech');
    assert.equal(built.fileName, 'acme-tech.ts');
    assert.match(built.content, /import type \{ CareerEntry \} from '\.\.\/\.\.\/types\/workspace\.ts';/);
    assert.match(built.content, /export const ACME_TECH_CAREER: CareerEntry = \{/);
    assert.match(built.content, /id: 'career\/acme-tech\.log'/);
    assert.match(built.content, /startDateIso: '2024-03-01'/);
    assert.match(built.content, /Mar 2024 – 2026/);
    assert.match(built.content, /TODO\(pt\)/);
    assert.equal(built.content.includes('99999-1234'), false);
  });
});

describe('scripts/sync-linkedin CLI', () => {
  it('never leaks redacted company names to stdout and supports directory and .zip exports', () => {
    const tmpDir = mkdtempSync(path.join(os.tmpdir(), 'linkedin-sync-test-'));
    try {
      const csvDir = path.join(tmpDir, 'export');
      const zipPath = path.join(tmpDir, 'export.zip');
      const cfgPath = path.join(tmpDir, 'config.json');

      execFileSync('mkdir', ['-p', csvDir]);
      writeFileSync(
        path.join(csvDir, 'Positions.csv'),
        [
          'Company Name,Title,Description,Location,Started On,Finished On',
          'Secret Stealth Employer,Staff Eng,"Confidential",Remote,Jan 2025,Dec 2025',
          'Undisclosed Current Inc,Principal Eng,"Current",Remote,Jan 2026,',
          'Public Startup,Frontend Eng,"Shipped app",Remote,Jan 2024,Dec 2024',
          'Existing Co,Frontend Eng,"Already handcrafted",Remote,Jan 2023,Dec 2023',
        ].join('\n'),
        'utf8'
      );
      writeFileSync(
        path.join(csvDir, 'Recommendations_Received.csv'),
        [
          'First Name,Last Name,Company,Job Title,Text,Creation Date,Status',
          'Jane,Doe,Secret Stealth Employer LLC,Tech Lead,"Great engineer!",01/01/26,VISIBLE',
        ].join('\n'),
        'utf8'
      );
      writeFileSync(path.join(csvDir, 'Skills.csv'), 'Name\nTypeScript\nRust\n', 'utf8');
      writeFileSync(
        cfgPath,
        JSON.stringify({
          excludeOpenEndedPositions: true,
          excludeCompanies: ['Secret Stealth Employer'],
          allowCompanies: ['Kivid'],
        }),
        'utf8'
      );

      const dirOut = execFileSync(
        process.execPath,
        ['scripts/sync-linkedin.mts', csvDir, `--config=${cfgPath}`],
        { encoding: 'utf8' }
      );
      assert.equal(dirOut.includes('Secret Stealth Employer'), false);
      assert.equal(dirOut.includes('Undisclosed Current Inc'), false);
      assert.match(dirOut, /New positions: 2/);
      assert.match(dirOut, /Public Startup/);
      assert.match(dirOut, /Redacted positions: 2/);
      assert.match(dirOut, /New recommendations \(VISIBLE\): 0/);
      assert.match(dirOut, /excluded-company/);
      assert.match(dirOut, /open-ended-position/);
      assert.match(dirOut, /Rust/);

      execFileSync('zip', [
        '-q',
        '-j',
        zipPath,
        path.join(csvDir, 'Positions.csv'),
        path.join(csvDir, 'Recommendations_Received.csv'),
        path.join(csvDir, 'Skills.csv'),
      ]);
      const zipOut = execFileSync(
        process.execPath,
        ['scripts/sync-linkedin.mts', zipPath, `--config=${cfgPath}`],
        { encoding: 'utf8' }
      );
      assert.equal(zipOut.includes('Secret Stealth Employer'), false);
      assert.equal(zipOut.includes('Undisclosed Current Inc'), false);
      assert.match(zipOut, /New positions: 2/);
      assert.match(zipOut, /Redacted positions: 2/);
      assert.match(zipOut, /New recommendations \(VISIBLE\): 0/);

      const outDir = path.join(tmpDir, 'career-out');
      mkdirSync(outDir, { recursive: true });
      const existingFile = path.join(outDir, 'existing-co.ts');
      const sentinel = '// handcrafted career file\n';
      writeFileSync(existingFile, sentinel, 'utf8');

      const stackPath = path.resolve('src/data/stack.ts');
      const stackBefore = readFileSync(stackPath, 'utf8');

      const writeOut = execFileSync(
        process.execPath,
        ['scripts/sync-linkedin.mts', csvDir, `--config=${cfgPath}`, '--write', `--out-dir=${outDir}`],
        { encoding: 'utf8' }
      );

      assert.equal(writeOut.includes('Secret Stealth Employer'), false);
      assert.equal(writeOut.includes('Undisclosed Current Inc'), false);
      assert.match(writeOut, /Created:.*public-startup\.ts/);
      assert.match(writeOut, /Skipped \(already exists\):.*existing-co\.ts/);
      assert.equal(existsSync(path.join(outDir, 'public-startup.ts')), true);
      assert.match(readFileSync(path.join(outDir, 'public-startup.ts'), 'utf8'), /TODO\(pt\)/);
      assert.equal(readFileSync(existingFile, 'utf8'), sentinel);
      assert.equal(readFileSync(stackPath, 'utf8'), stackBefore);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
