import { buildToolMetadata } from "@/lib/tool-seo-data";
import ToolSeoContent from "@/components/seo/ToolSeoContent";

export const metadata = buildToolMetadata("ai-studio");

export default function AiStudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolSeoContent slug="ai-studio" />
    </>
  );
}
