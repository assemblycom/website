// The ?page=N pages of the archive. Middleware serves `?page=N` from here and
// redirects a direct hit to the ?page= URL, so this is never a public address.
// Rendered on first request and then cached like the archive's front page.
export { default, generateMetadata } from "../../page";

export function generateStaticParams() {
  return [];
}
