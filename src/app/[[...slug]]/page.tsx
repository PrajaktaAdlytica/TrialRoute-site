import { notFound } from "next/navigation";
import { MarketingPage } from "@/components/marketing-page";
import { HomePage } from "@/components/home-page";
import { pageContent } from "@/lib/content";

export function generateStaticParams() {
  return Object.keys(pageContent)
    .filter((key) => key !== "home")
    .map((key) => ({ slug: key.split("/") }));
}

export default async function CatchAllPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const page = pageContent[slug.length ? slug.join("/") : "home"];
  if (!page) notFound();
  if (page.key === "home") return <HomePage />;
  return <MarketingPage page={page} />;
}
