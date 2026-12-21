import type { Metadata } from "next";
import { BlogBrowser } from "@/components/blog/blog-browser";
import { getResources, toCard } from "@/lib/ghost";
import { pageCount, pageFromParam, pagedSeo } from "@/lib/blog";
import { RESOURCES_PATH } from "@/lib/resources";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

/**
 * The index of the #resources posts. The blog's archive without its lead or
 * its tag shelves: the same title, the same card grid, the same ?page= paging
 * (served from /resources/page/N by middleware, as the blog's is).
 */
async function archive(requested: string | undefined) {
  const posts = await getResources();
  return { posts, page: pageFromParam(requested, pageCount(posts.length)) };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { page } = await archive((await params).page);
  return pageMetadata(pagedSeo(PAGE_SEO.resources, page));
}

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ page?: string }>;
}) {
  const { posts, page } = await archive((await params).page);

  return (
    <div className="mx-auto max-w-[1600px] px-6 pb-20 pt-12 md:px-10 md:pb-24 md:pt-16">
      <h1 className="type-display text-foreground">Resources</h1>

      <div className="mt-10 md:mt-14">
        <BlogBrowser
          posts={posts.map(toCard)}
          basePath={RESOURCES_PATH}
          postPath={RESOURCES_PATH}
          pagerLabel="Resources pages"
          page={page}
        />
      </div>
    </div>
  );
}
