import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handleWaitlistSignup, WAITLIST_UNAVAILABLE_ERROR } from './waitlist.ts';

const ENV = { NOTION_WAITLIST_TOKEN: 'secret-token', NOTION_WAITLIST_DATA_SOURCE_ID: 'ds-123' };

const post = (body, headers = {}) =>
  new Request('https://assembly.example/api/waitlist', {
    method: 'POST',
    headers: { host: 'assembly.example', origin: 'https://assembly.example', 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

// A fake Notion: records every call, answers the lookup and the create.
function notion({ existing = 0, lookupStatus = 200, createStatus = 200, throwOn } = {}) {
  const calls = [];
  const fn = async (url, init) => {
    calls.push({ url, init, body: init?.body ? JSON.parse(init.body) : undefined });
    if (throwOn && url.includes(throwOn)) throw new Error('network down (secret-token)');
    if (url.includes('/query')) {
      return Response.json(
        lookupStatus === 200 ? { results: Array.from({ length: existing }, () => ({ id: 'row-1' })) } : { code: 'unauthorized' },
        { status: lookupStatus },
      );
    }
    return Response.json(createStatus === 200 ? { id: 'page' } : { code: 'validation_error' }, { status: createStatus });
  };
  return { fn, calls };
}

const run = (body, { deps = {}, headers, n = notion() } = {}) =>
  handleWaitlistSignup(post(body, headers), { env: ENV, fetch: n.fn, isExistingCustomer: async () => null, ...deps }).then(
    (res) => ({ res, n }),
  );

test('a new email is written to Notion with Status New and Source Website', async () => {
  const { res, n } = await run({ email: '  Jane@Company.COM ' });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(n.calls.length, 2);
  const [lookup, create] = n.calls;
  assert.equal(lookup.url, 'https://api.notion.com/v1/data_sources/ds-123/query');
  assert.deepEqual(lookup.body.filter, { property: 'Email', title: { equals: 'jane@company.com' } });
  assert.equal(create.url, 'https://api.notion.com/v1/pages');
  assert.deepEqual(create.body.parent, { type: 'data_source_id', data_source_id: 'ds-123' });
  assert.equal(create.body.properties.Email.title[0].text.content, 'jane@company.com');
  assert.equal(create.body.properties.Status.status.name, 'New');
  assert.equal(create.body.properties.Source.select.name, 'Website');
  assert.equal('Existing Assembly customer' in create.body.properties, false);
  assert.equal(create.init.headers.authorization, 'Bearer secret-token');
  assert.equal(create.init.headers['notion-version'], '2025-09-03');
});

test('a skip request is written with Source Skip the line', async () => {
  const { res, n } = await run({ email: 'jane@company.com', source: 'skip' });
  assert.equal(res.status, 200);
  const create = n.calls[1];
  assert.equal(create.body.properties.Source.select.name, 'Skip the line');
});

test('a skip request for an email already on the list marks that row', async () => {
  const { res, n } = await run({ email: 'jane@company.com', source: 'skip' }, { n: notion({ existing: 1 }) });
  assert.equal(res.status, 200);
  assert.equal(n.calls.length, 2);
  const update = n.calls[1];
  assert.equal(update.url, 'https://api.notion.com/v1/pages/row-1');
  assert.equal(update.init.method, 'PATCH');
  assert.deepEqual(update.body.properties, { Source: { select: { name: 'Skip the line' } } });
});

test('a failed skip update is reported, not confirmed', async () => {
  const { res } = await run({ email: 'jane@company.com', source: 'skip' }, { n: notion({ existing: 1, createStatus: 500 }) });
  assert.equal(res.status, 503);
});

test('an email already on the list gets the same success and no second row', async () => {
  const { res, n } = await run({ email: 'jane@company.com' }, { n: notion({ existing: 1 }) });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(n.calls.length, 1);
  assert.ok(n.calls[0].url.endsWith('/query'));
});

test('the customer box is ticked only when the check says true', async () => {
  for (const [answer, ticked] of [[true, true], [false, false], [null, false]]) {
    const { n } = await run({ email: 'a@b.co' }, { deps: { isExistingCustomer: async () => answer } });
    assert.equal('Existing Assembly customer' in n.calls[1].body.properties, ticked);
    if (ticked) assert.equal(n.calls[1].body.properties['Existing Assembly customer'].checkbox, true);
  }
});

test('a failing customer check does not block the signup', async () => {
  const { res, n } = await run(
    { email: 'a@b.co' },
    { deps: { isExistingCustomer: async () => { throw new Error('boom'); } } },
  );
  assert.equal(res.status, 200);
  assert.equal(n.calls.length, 2);
});

test('invalid emails are refused before Notion is called', async () => {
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

test('missing configuration answers 503 and does not call Notion', async () => {
  for (const env of [{}, { NOTION_WAITLIST_TOKEN: 'x' }, { NOTION_WAITLIST_DATA_SOURCE_ID: 'x' }]) {
    const n = notion();
    const res = await handleWaitlistSignup(post({ email: 'a@b.co' }), { env, fetch: n.fn });
    assert.equal(res.status, 503);
    assert.equal((await res.json()).error, WAITLIST_UNAVAILABLE_ERROR);
    assert.equal(n.calls.length, 0);
  }
});

test('a Notion failure answers 503 and logs no email or token', async () => {
  const logged = [];
  const orig = console.error;
  console.error = (...a) => logged.push(a.join(' '));
  try {
    for (const opts of [{ lookupStatus: 401 }, { createStatus: 400 }, { throwOn: '/query' }, { throwOn: '/pages' }]) {
      const { res } = await run({ email: 'private@person.co' }, { n: notion(opts) });
      assert.equal(res.status, 503);
      assert.equal((await res.json()).error, WAITLIST_UNAVAILABLE_ERROR);
    }
  } finally {
    console.error = orig;
  }
  assert.ok(logged.length >= 4);
  for (const line of logged) {
    assert.ok(!line.includes('private@person.co'), line);
    assert.ok(!line.includes('secret-token'), line);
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
