import ServiceLandingTemplate, {
  buildServiceMetadata,
} from "@/components/services/ServiceLandingTemplate";
import { SERVICE_PAGES } from "@/lib/service-pages-data";

const config = SERVICE_PAGES["/services/digital-marketing"];

export const metadata = buildServiceMetadata(config);

export default function DigitalMarketingPage() {
  return <ServiceLandingTemplate config={config} />;
}
