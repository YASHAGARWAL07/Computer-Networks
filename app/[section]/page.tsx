import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionPage } from "@/components/section-page";
import { specialPages, units, validSections } from "@/lib/curriculum";

export function generateStaticParams() {
  return validSections.map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const unit = units.find((entry) => entry.slug === section);
  const special = specialPages.find((entry) => entry.slug === section);
  const title = unit ? `Unit ${unit.id}: ${unit.title}` : special?.title;
  const description = unit?.description ?? special?.description;
  if (!title) return {};
  return { title: `${title} — Computer Networks Notes`, description, alternates: { canonical: `/${section}` } };
}

export default async function SectionRoute({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!validSections.includes(section)) notFound();
  return <SectionPage section={section} />;
}
