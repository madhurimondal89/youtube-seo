import { buildToolMetadata } from "@/lib/tool-seo-data";
import ToolSeoContent from "@/components/seo/ToolSeoContent";

export const metadata = buildToolMetadata("content-gaps");

export default function ContentGapsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolSeoContent slug="content-gaps" />
    </>
  );
}
