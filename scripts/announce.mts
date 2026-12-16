// Create a Buttondown email as a DRAFT from an announcement file.
//
//   npm run announce -- announcements/2026-12-16-week-six.md
//   npm run announce -- announcements/2026-12-16-week-six.md --dry-run
//
// The file's first line is "Subject: ...", followed by a blank line and the
// body in Markdown. This script only ever saves a draft. It never sends or
// schedules: it always sets status "draft" (Buttondown's default for a new
// email is "about_to_send", which would send it), never sets publish_date,
// and checks that Buttondown saved the email as a draft.
//
// Needs BUTTONDOWN_API_KEY in the environment (the npm script loads
// .env.local if it exists).

import { readFileSync } from 'node:fs';

const API_URL = 'https://api.buttondown.com/v1/emails';
// Pin the API version so a future default change can't alter behavior.
const API_VERSION = '2026-11-10';

function fail(message: string): never {
  console.error(`announce: ${message}`);
  process.exit(1);
}

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const file = args.find((a) => !a.startsWith('--'));
if (!file) fail('give the announcement file, e.g. npm run announce -- announcements/<date>-<slug>.md');

const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const match = text.match(/^Subject:[ \t]*(.+)\n\s*\n([\s\S]+)$/);
if (!match) fail(`${file} must start with "Subject: ..." then a blank line, then the body`);
const subject = match[1].trim();
const body = match[2].trimEnd() + '\n';

// Never send fields that could send or schedule the email.
const payload = { subject, body, status: 'draft' as const };

if (dryRun) {
  console.log('Dry run: nothing sent to Buttondown.\n');
  console.log(`Subject: ${payload.subject}\nStatus:  ${payload.status}\n\n${payload.body}`);
  process.exit(0);
}

const apiKey = process.env.BUTTONDOWN_API_KEY;
if (!apiKey) fail('BUTTONDOWN_API_KEY is not set (see the README, "Announcing a new publication")');

const response = await fetch(API_URL, {
  method: 'POST',
  headers: {
    Authorization: `Token ${apiKey}`,
    'Content-Type': 'application/json',
    'X-API-Version': API_VERSION,
  },
  body: JSON.stringify(payload),
});

const data = await response.json().catch(() => ({}));

if (!response.ok) {
  fail(`Buttondown returned ${response.status}: ${JSON.stringify(data)}`);
}

if (data.status !== 'draft') {
  fail(
    `Buttondown saved the email with status "${data.status}", not "draft". ` +
      `Check https://buttondown.com/emails right away. Email id: ${data.id}`
  );
}

console.log(`Draft saved in Buttondown (not sent).`);
console.log(`Subject: ${data.subject}`);
console.log(`Open it: https://buttondown.com/emails/${data.id}`);
console.log(`(If that link doesn't open, it's under Emails, then Drafts.)`);
