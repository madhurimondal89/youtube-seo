import { buildToolMetadata } from "@/lib/tool-seo-data";
import ToolSeoContent from "@/components/seo/ToolSeoContent";

export const metadata = buildToolMetadata("channel-audit");

export default function ChannelAuditLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolSeoContent slug="channel-audit" />
    </>
  );
}
