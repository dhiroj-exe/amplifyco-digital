import ServiceLandingTemplate, {
  buildServiceMetadata,
} from "@/components/services/ServiceLandingTemplate";
import { SERVICE_PAGES } from "@/lib/service-pages-data";

const config = SERVICE_PAGES["/services/website-development"];

export const metadata = buildServiceMetadata(config);

export default function WebsiteDevelopmentPage() {
  return <ServiceLandingTemplate config={config} />;
}
