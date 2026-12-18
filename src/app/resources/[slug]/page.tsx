import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/blog/post-article";
import { getAuthors, getResource, getResources } from "@/lib/ghost";
import { RESOURCES_SECTION, resourcePath } from "@/lib/resources";
import { pageMetadata } from "@/lib/seo";

/**
 * A post tagged #resources in Ghost, on the same template as a blog guide.
 * Which posts land here is decided by that tag; see src/lib/resources.ts.
 */
export async function generateStaticParams() {
  return (await getResources()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getResource(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    // Self-referencing: the canonical names this URL, not the /blog one the
    // post used to live at.
    path: resourcePath(post.slug),
  });
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getResource(slug);
  // Deliberately no redirect back to /blog when the tag comes off. Redirects
  // run one way only, /blog to /resources, because the two decisions read
  // Ghost through different caches (middleware's and the pages'), and a
  // redirect each way would loop for as long as those disagreed about a post.
  if (!post) notFound();

  // Author pages live on the blog and list only blog posts, so an author whose
  // posts have all moved here has none. Their byline (and the schema's author
  // url, which reads the same field) stays plain text rather than linking to a
  // 404.
  const hasAuthorPage = (await getAuthors()).some(
    (author) => author.slug === post.authorSlug,
  );
  return (
    <PostArticle
      post={hasAuthorPage ? post : { ...post, authorSlug: undefined }}
      section={RESOURCES_SECTION}
    />
  );
}
