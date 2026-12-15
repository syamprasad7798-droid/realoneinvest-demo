import { posts } from "@/lib/content";
import { PostPage, postMetadata } from "@/components/content/post-page";

export function generateStaticParams() {
  return posts("insights").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  return postMetadata("insights", (await params).slug);
}

export default async function Page({ params }: PageProps<"/insights/[slug]">) {
  return <PostPage section="insights" slug={(await params).slug} />;
}
