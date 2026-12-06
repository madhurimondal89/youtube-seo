import { buildToolMetadata } from "@/lib/tool-seo-data";
import ToolSeoContent from "@/components/seo/ToolSeoContent";

export const metadata = buildToolMetadata("competitors");

export default function CompetitorsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolSeoContent slug="competitors" />
    </>
  );
}
