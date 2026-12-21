// The ?page=N pages of the resources index, the blog archive's arrangement:
// middleware serves `?page=N` from here and redirects a direct hit to the
// ?page= URL, so this is never a public address.
export { default, generateMetadata } from "../../page";

export function generateStaticParams() {
  return [];
}
