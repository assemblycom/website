import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handleWaitlistSignup, WAITLIST_UNAVAILABLE_ERROR } from './waitlist.ts';

const WEBHOOK = 'https://hooks.slack.example/services/secret-path';
const ENV = { SLACK_WAITLIST_WEBHOOK_URL: WEBHOOK };

const post = (body, headers = {}) =>
  new Request('https://assembly.example/api/waitlist', {
    method: 'POST',
    headers: { host: 'assembly.example', origin: 'https://assembly.example', 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

// A fake Slack webhook: records every call and answers with the given status.
function slack({ status = 200, throws = false } = {}) {
  const calls = [];
  const fn = async (url, init) => {
    calls.push({ url, init, body: init?.body ? JSON.parse(init.body) : undefined });
    if (throws) throw new Error(`network down (${WEBHOOK})`);
    return new Response(status === 200 ? 'ok' : 'invalid_payload', { status });
  };
  return { fn, calls };
}

const run = (body, { deps = {}, headers, n = slack() } = {}) =>
  handleWaitlistSignup(post(body, headers), { env: ENV, fetch: n.fn, isExistingCustomer: async () => null, ...deps }).then(
    (res) => ({ res, n }),
  );

test('a new email is posted to the Slack webhook', async () => {
  const { res, n } = await run({ email: '  Jane@Company.COM ' });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(n.calls.length, 1);
  assert.equal(n.calls[0].url, WEBHOOK);
  assert.equal(n.calls[0].init.method, 'POST');
  assert.equal(n.calls[0].body.text, 'New waitlist signup: jane@company.com');
});

test('Slack control syntax in the address is escaped, not sent as a mention', async () => {
  const { res, n } = await run({ email: '<!channel>@example.com' });
  assert.equal(res.status, 200);
  assert.equal(n.calls[0].body.text, 'New waitlist signup: &lt;!channel&gt;@example.com');
});

test('a skip request says so in the message', async () => {
  const { n } = await run({ email: 'jane@company.com', source: 'skip' });
  assert.equal(n.calls[0].body.text, 'New waitlist signup: jane@company.com (asked to skip the line)');
});

test('the customer note appears only when the check says true', async () => {
  for (const [answer, noted] of [[true, true], [false, false], [null, false]]) {
    const { n } = await run({ email: 'a@b.co' }, { deps: { isExistingCustomer: async () => answer } });
    assert.equal(n.calls[0].body.text.includes('existing Assembly customer'), noted);
  }
});

test('a failing customer check does not block the signup', async () => {
  const { res, n } = await run(
    { email: 'a@b.co' },
    { deps: { isExistingCustomer: async () => { throw new Error('boom'); } } },
  );
  assert.equal(res.status, 200);
  assert.equal(n.calls.length, 1);
});

test('invalid emails are refused before Slack is called', async () => {
  for (const email of ['', 'nope', 'a@b', 'a b@c.co', 42, null, `${'a'.repeat(250)}@b.co`]) {
    const { res, n } = await run({ email });
    assert.equal(res.status, 400, String(email));
    assert.match((await res.json()).error, /complete email address/);
    assert.equal(n.calls.length, 0);
  }
  const { res } = await run('{not json');
  assert.equal(res.status, 400);
  const big = await run({ email: 'a@b.co', pad: 'x'.repeat(5000) });
  assert.equal(big.res.status, 413);
});

test('a filled honeypot looks like success and writes nothing', async () => {
  const { res, n } = await run({ email: 'bot@spam.co', company: 'Acme' });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(n.calls.length, 0);
});

test('a request from another origin, or with none, is refused', async () => {
  for (const headers of [{ origin: 'https://evil.example' }, { origin: '' }]) {
    const { res, n } = await run({ email: 'a@b.co' }, { headers });
    assert.equal(res.status, 403);
    assert.equal(n.calls.length, 0);
  }
  // Behind a proxy, the forwarded host is the public one.
  const ok = await run({ email: 'a@b.co' }, { headers: { host: 'internal:3000', 'x-forwarded-host': 'assembly.example' } });
  assert.equal(ok.res.status, 200);
});

test('missing configuration answers 503 and does not call Slack', async () => {
  const n = slack();
  const res = await handleWaitlistSignup(post({ email: 'a@b.co' }), { env: {}, fetch: n.fn });
  assert.equal(res.status, 503);
  assert.equal((await res.json()).error, WAITLIST_UNAVAILABLE_ERROR);
  assert.equal(n.calls.length, 0);
});

test('a Slack failure answers 503 and logs no email or webhook URL', async () => {
  const logged = [];
  const orig = console.error;
  console.error = (...a) => logged.push(a.join(' '));
  try {
    for (const opts of [{ status: 400 }, { status: 500 }, { throws: true }]) {
      const { res } = await run({ email: 'private@person.co' }, { n: slack(opts) });
      assert.equal(res.status, 503);
      assert.equal((await res.json()).error, WAITLIST_UNAVAILABLE_ERROR);
    }
  } finally {
    console.error = orig;
  }
  assert.ok(logged.length >= 3);
  for (const line of logged) {
    assert.ok(!line.includes('private@person.co'), line);
    assert.ok(!line.includes('secret-path'), line);
  }
});

test('a body that is not sent as JSON is refused', async () => {
  for (const headers of [{ 'content-type': 'text/plain' }, { 'content-type': 'application/x-www-form-urlencoded' }, { 'content-type': '' }]) {
    const { res, n } = await run({ email: 'a@b.co' }, { headers });
    assert.equal(res.status, 415);
    assert.equal(n.calls.length, 0);
  }
  const ok = await run({ email: 'a@b.co' }, { headers: { 'content-type': 'Application/JSON; charset=utf-8' } });
  assert.equal(ok.res.status, 200);
});
