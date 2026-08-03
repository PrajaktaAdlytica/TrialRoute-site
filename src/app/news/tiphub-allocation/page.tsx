import type { Metadata } from "next";
import { AnnouncementPageContent } from "../../../components/announcement-page-content";

const title = "TriaRoute joins the TipHub portfolio";
const description = "TipHub announces a $525K portfolio allocation to TriaRoute, supporting its work across healthcare AI and care routing.";
const canonical = "https://www.triaroute.com/news/tiphub-allocation";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "TriaRoute",
    type: "article",
  },
};

export default function TipHubAllocationPage() {
  return <AnnouncementPageContent/>;
}
