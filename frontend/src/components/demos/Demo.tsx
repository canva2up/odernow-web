import type { DemoKey } from "@/content/products";
import { GuestPhone } from "./GuestPhone";
import { OpsBoard } from "./OpsBoard";
import { Workspace } from "./Workspace";
import { BillingDemo, InsightsDemo } from "./BillingInsights";
import { BrandSwitcher } from "./BrandSwitcher";
import { OutletSwitcher } from "./OutletSwitcher";
import { PrintingEcosystem } from "./PrintingEcosystem";

export function Demo({ id }: { id: DemoKey }) {
  switch (id) {
    case "phone": return <div className="demo-phone-stage"><GuestPhone /></div>;
    case "kds": return <div className="dark-shell"><OpsBoard /></div>;
    case "workspace": return <Workspace />;
    case "billing": return <BillingDemo />;
    case "brands": return <BrandSwitcher />;
    case "outlets": return <OutletSwitcher />;
    case "printing": return <PrintingEcosystem />;
    case "insights": return <InsightsDemo />;
  }
}
