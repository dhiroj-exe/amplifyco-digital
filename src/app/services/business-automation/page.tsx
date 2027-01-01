import ServiceLandingTemplate, {
  buildServiceMetadata,
} from "@/components/services/ServiceLandingTemplate";
import { SERVICE_PAGES } from "@/lib/service-pages-data";

const config = SERVICE_PAGES["/services/business-automation"];

export const metadata = buildServiceMetadata(config);

export default function BusinessAutomationPage() {
  return <ServiceLandingTemplate config={config} />;
}
