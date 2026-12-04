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
// A signup becomes one message in the team's waitlist Slack channel, posted
// through an incoming webhook. The webhook URL is a secret, so this only ever
// runs on the server; the browser sends an email and gets back "ok" or an
// error.
//
// Every success looks the same to the caller, including a honeypot hit, so
// the response cannot be used to find out who has signed up.
// ─────────────────────────────────────────────────────────────────────────

const MAX_BODY_BYTES = 2048;
// RFC 5321's limit for an address.
const MAX_EMAIL_LENGTH = 254;
// Same pattern the demo-booking form validates with.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SLACK_TIMEOUT_MS = 8000;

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

// Slack reads <…> as mentions and links, so a visitor's text could otherwise
// ping the channel; these three are the escapes Slack documents.
const escapeSlack = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The Slack message for one signup: the address, plus what the team acts on. */
function slackText(email: string, skip: boolean, customer: boolean | null) {
  const notes = [
    skip ? "asked to skip the line" : "",
    customer === true ? "existing Assembly customer" : "",
  ].filter(Boolean);
  return `New waitlist signup: ${escapeSlack(email)}${notes.length ? ` (${notes.join(", ")})` : ""}`;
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

  const webhook = env.SLACK_WAITLIST_WEBHOOK_URL;
  if (!webhook) {
    console.error("[waitlist] SLACK_WAITLIST_WEBHOOK_URL is not set");
    return json({ error: WAITLIST_UNAVAILABLE_ERROR }, 503);
  }

  // Only noted when the check positively says so; "don't know" (null) and a
  // failed check both leave it out.
  let customer: boolean | null = null;
  try {
    customer = await isExistingCustomer(email);
  } catch {
    console.error("[waitlist] customer check failed");
  }

  try {
    const posted = await doFetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: slackText(email, skip, customer) }),
      signal: AbortSignal.timeout(SLACK_TIMEOUT_MS),
    });
    if (!posted.ok) {
      // Status only: the URL is the secret and the body can echo the email.
      console.error(`[waitlist] Slack post failed: ${posted.status}`);
      return json({ error: WAITLIST_UNAVAILABLE_ERROR }, 503);
    }
    return json({ ok: true }, 200);
  } catch {
    // Network error or timeout. No detail: the error can carry the URL.
    console.error("[waitlist] Slack request failed");
    return json({ error: WAITLIST_UNAVAILABLE_ERROR }, 503);
  }
}
