import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { PostArticle } from "@/components/blog/post-article";
import { getPost, getPosts, getResource } from "@/lib/ghost";
import { BLOG_SECTION, resourcePath } from "@/lib/resources";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return pageMetadata({
    // The SEO title Ghost carries, not the editorial one: it is the title-cased
    // version written for the search result. The <h1> keeps `title`, which is
    // what that field is for — the two are allowed to differ.
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) {
    // Moved to /resources. Middleware answers this with a 301 before the page
    // is reached; this is the backstop for when its Ghost lookup couldn't, and
    // a page can only redirect with a 308.
    if (await getResource(slug)) permanentRedirect(resourcePath(slug));
    notFound();
  }
  return <PostArticle post={post} section={BLOG_SECTION} />;
}
