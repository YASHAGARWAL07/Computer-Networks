import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicPage } from "@/components/topic-page";
import { allTopics, findTopic } from "@/lib/curriculum";

export function generateStaticParams() {
  return allTopics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = findTopic(slug);
  if (!topic) return {};
  return {
    title: `${topic.title} — Computer Networks Notes`,
    description: topic.description,
    alternates: { canonical: `/topics/${topic.slug}` },
    openGraph: { title: `${topic.title} — Computer Networks Notes`, description: topic.description, type: "article" },
  };
}

export default async function TopicRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = findTopic(slug);
  if (!topic) notFound();
  return <TopicPage topic={topic} />;
}
