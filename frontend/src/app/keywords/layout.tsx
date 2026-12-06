import { buildToolMetadata } from "@/lib/tool-seo-data";
import ToolSeoContent from "@/components/seo/ToolSeoContent";

export const metadata = buildToolMetadata("keywords");

export default function KeywordsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolSeoContent slug="keywords" />
    </>
  );
}
