import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

export const metadata: Metadata = {
  title: "Computer Networks Notes",
  description: "A personal collection of structured Computer Networks notes following the university syllabus.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomePage />;
}
