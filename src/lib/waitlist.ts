import { INVALID_EMAIL_ERROR } from "./constants";
import { isExistingAssemblyCustomer } from "./waitlist-customer-check";
import {
  WAITLIST_HONEYPOT_FIELD,
  WAITLIST_SKIP_SOURCE,
} from "./waitlist-fields";

// ─────────────────────────────────────────────────────────────────────────
// WAITLIST SIGNUP — the logic behind POST /api/waitlist, kept out of the route
// file so it can be tested without a server.
//
// A signup becomes one row in the "Assistant Waitlist" Notion database. The
// Notion token is a secret, so this only ever runs on the server; the browser
// sends an email and gets back "ok" or an error.
//
// Properties written (the database's own names): Email (title), Status = New,
// Source = Website (or "Skip the line" for a skip request), and "Existing Assembly customer" only when the customer
// check says true. "Joined at" is Notion's own created-time column.
//
// Every success looks the same to the caller, including an address that is
// already on the list and a honeypot hit, so the response cannot be used to
// find out who has signed up.
// ─────────────────────────────────────────────────────────────────────────

/** A version that has data sources (parent: data_source_id, /data_sources/…/query). */
const NOTION_VERSION = "2025-09-03";
const NOTION_API = "https://api.notion.com/v1";

const MAX_BODY_BYTES = 2048;
// RFC 5321's limit for an address.
const MAX_EMAIL_LENGTH = 254;
// Same pattern the demo-booking form validates with.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The Source a signup gets, by where it came from: the waitlist form, or the
 *  "Customers skip the line" request, which asks the team to reach out. */
const SOURCE_WEBSITE = "Website";
const SOURCE_SKIP = "Skip the line";

export const WAITLIST_UNAVAILABLE_ERROR =
  "We couldn't add you just now. Try again in a moment.";

export interface WaitlistDeps {
  env: Partial<Record<string, string | undefined>>;
  fetch: typeof fetch;
  isExistingCustomer: (email: string) => Promise<boolean | null>;
}

const json = (body: unknown, status: number) => Response.json(body, { status });

// A browser always sends Origin on a cross-site or same-site POST. Requiring it
// to name this host stops another website posting to the route from a visitor's
// browser; it is not a defence against a script, which is what the honeypot and
// the dedupe are for.
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return !!host && new URL(origin).host === host;
  } catch {
    return false;
  }
}

function notionHeaders(token: string) {
  return {
    authorization: `Bearer ${token}`,
    "notion-version": NOTION_VERSION,
    "content-type": "application/json",
  };
}

async function notionError(res: Response, step: string) {
  // Notion's error code only ("object_not_found", "unauthorized"…), never the
  // body, which can echo what was sent.
  let code = "unknown";
  try {
    code = ((await res.json()) as { code?: string }).code ?? code;
  } catch {}
  console.error(`[waitlist] Notion ${step} failed: ${res.status} ${code}`);
}

export async function handleWaitlistSignup(
  request: Request,
  deps: Partial<WaitlistDeps> = {},
): Promise<Response> {
  const env = deps.env ?? process.env;
  const doFetch = deps.fetch ?? fetch;
  const isExistingCustomer =
    deps.isExistingCustomer ?? isExistingAssemblyCustomer;

  if (!sameOrigin(request)) {
    return json({ error: "Forbidden" }, 403);
  }

  // The form sends JSON. Refusing anything else keeps the route off the simple
  // cross-site form and text posts a browser will send without a preflight.
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .startsWith("application/json")
  ) {
    return json({ error: "Unsupported media type" }, 415);
  }

  // Bounded read: nothing here is bigger than an email address.
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "Invalid body" }, 413);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Invalid body" }, 400);
  }
  const fields = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;

  // A filled honeypot gets the normal success answer and nothing is written.
  const trap = fields[WAITLIST_HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") {
    return json({ ok: true }, 200);
  }

  const email =
    typeof fields.email === "string" ? fields.email.trim().toLowerCase() : "";
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return json({ error: INVALID_EMAIL_ERROR }, 400);
  }

  const skip = fields.source === WAITLIST_SKIP_SOURCE;
  const source = skip ? SOURCE_SKIP : SOURCE_WEBSITE;

  const token = env.NOTION_WAITLIST_TOKEN;
  const dataSourceId = env.NOTION_WAITLIST_DATA_SOURCE_ID;
  if (!token || !dataSourceId) {
    console.error(
      "[waitlist] NOTION_WAITLIST_TOKEN or NOTION_WAITLIST_DATA_SOURCE_ID is not set",
    );
    return json({ error: WAITLIST_UNAVAILABLE_ERROR }, 503);
  }

  const headers = notionHeaders(token);
  try {
    // Already on the list? Say the same thing and write nothing.
    const found = await doFetch(
      `${NOTION_API}/data_sources/${encodeURIComponent(dataSourceId)}/query`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          filter: { property: "Email", title: { equals: email } },
          page_size: 1,
        }),
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!found.ok) {
      await notionError(found, "lookup");
      return json({ error: WAITLIST_UNAVAILABLE_ERROR }, 503);
    }
    const existing = (await found.json()) as { results?: { id?: string }[] };
    const row = existing.results?.[0];
    if (row) {
      // Someone already on the list asking to skip it: mark their row so the
      // team sees the request. A plain signup leaves the row as it is.
      if (skip && row.id) {
        const updated = await doFetch(
          `${NOTION_API}/pages/${encodeURIComponent(row.id)}`,
          {
            method: "PATCH",
            headers,
            body: JSON.stringify({
              properties: { Source: { select: { name: source } } },
            }),
            signal: AbortSignal.timeout(8000),
          },
        );
        if (!updated.ok) {
          await notionError(updated, "update");
          return json({ error: WAITLIST_UNAVAILABLE_ERROR }, 503);
        }
      }
      return json({ ok: true }, 200);
    }

    // Only ticked when the check positively says so; "don't know" (null) and a
    // failed check both leave it unticked.
    let customer: boolean | null = null;
    try {
      customer = await isExistingCustomer(email);
    } catch {
      console.error("[waitlist] customer check failed");
    }

    const created = await doFetch(`${NOTION_API}/pages`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        parent: { type: "data_source_id", data_source_id: dataSourceId },
        properties: {
          Email: { title: [{ text: { content: email } }] },
          Status: { status: { name: "New" } },
          Source: { select: { name: source } },
          ...(customer === true
            ? { "Existing Assembly customer": { checkbox: true } }
            : {}),
        },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!created.ok) {
      await notionError(created, "create");
      return json({ error: WAITLIST_UNAVAILABLE_ERROR }, 503);
    }
    return json({ ok: true }, 200);
  } catch {
    // Network error or timeout. No detail: the error can carry the request.
    console.error("[waitlist] Notion request failed");
    return json({ error: WAITLIST_UNAVAILABLE_ERROR }, 503);
  }
}
