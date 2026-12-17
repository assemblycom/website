// Deliberately NOT a "use client" module, for the same reason theme-script.ts
// isn't: the server layout inlines AUTH_INIT_SCRIPT into <head>, and a client
// module hands the server a reference proxy that stringifies into a syntax
// error rather than the script.

/**
 * The dashboard's session cookie. HttpOnly, so page scripts cannot see it; only
 * middleware reads it, to keep AUTH_HINT_COOKIE in step.
 */
export const SESSION_COOKIE = "current-portal-session";

/**
 * A readable copy of "is there a session", written and cleared by middleware.
 *
 * The pages are cached and shared by every visitor, so the server cannot stamp
 * the answer into the HTML any more. Middleware runs in front of the cache on
 * every page request, and the browser applies its Set-Cookie before the page's
 * head script runs, so the pre-paint script still has the answer in time.
 */
export const AUTH_HINT_COOKIE = "assembly-signed-in";

/**
 * Demo override so both states can be shown on a preview URL: add `?authed=1`
 * or `?authed=0` to any URL and the choice sticks until `?authed=clear`.
 */
export const DEMO_KEY = "studio:demo-authed";

/** `<html data-authed>`, the single source both the CSS and the hook read. */
export const AUTH_ATTRIBUTE = "authed";

/**
 * Pre-paint script that sets `<html data-authed>`. The demo override
 * (`?authed=1|0`, or one persisted in localStorage) wins; otherwise the answer
 * is the AUTH_HINT_COOKIE that middleware keeps in step with the session.
 * The override sits in its own try: a browser that blocks localStorage must
 * still get the real answer from the cookie.
 */
export const AUTH_INIT_SCRIPT = `try{var a=null;try{var q=new URLSearchParams(window.location.search).get('authed');if(q==='clear'){localStorage.removeItem('${DEMO_KEY}');}else if(q==='1'||q==='0'){localStorage.setItem('${DEMO_KEY}',q);a=q==='1';}if(a===null){var s=localStorage.getItem('${DEMO_KEY}');if(s==='1'||s==='0')a=s==='1';}}catch(e){}if(a===null)a=/(?:^|; )${AUTH_HINT_COOKIE}=1(?:;|$)/.test(document.cookie);document.documentElement.dataset.${AUTH_ATTRIBUTE}=a?'1':'0';}catch(e){}`;
