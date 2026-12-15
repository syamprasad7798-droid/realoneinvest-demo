import { posts } from "@/lib/content";
import { PostPage, postMetadata } from "@/components/content/post-page";

export function generateStaticParams() {
  return posts("community").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/community/[slug]">) {
  return postMetadata("community", (await params).slug);
}

export default async function Page({ params }: PageProps<"/community/[slug]">) {
  return <PostPage section="community" slug={(await params).slug} />;
}
