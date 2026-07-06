import { CocoAssistant } from "@/components/child/CocoAssistant";
import { ChildSidebar } from "@/components/child/ChildSidebar";

export default function ChildLayout({ children }: { children: React.ReactNode }) {
  return (
    <ChildSidebar>
      {children}
      <CocoAssistant />
    </ChildSidebar>
  );
}
