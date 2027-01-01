import ServiceLandingTemplate, {
  buildServiceMetadata,
} from "@/components/services/ServiceLandingTemplate";
import { SERVICE_PAGES } from "@/lib/service-pages-data";

const config = SERVICE_PAGES["/services/seo"];

export const metadata = buildServiceMetadata(config);

export default function SeoServicePage() {
  return <ServiceLandingTemplate config={config} />;
}
