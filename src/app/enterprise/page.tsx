import type { Metadata } from "next";
import { EnterpriseView } from "@/features/enterprise/enterprise-view";

export const metadata: Metadata = { title: "Enterprise" };

export default function Page() {
  return <EnterpriseView />;
}
