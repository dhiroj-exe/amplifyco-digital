import ServiceLandingTemplate, {
  buildServiceMetadata,
} from "@/components/services/ServiceLandingTemplate";
import { SERVICE_PAGES } from "@/lib/service-pages-data";

const config = SERVICE_PAGES["/amplifyflow"];

export const metadata = buildServiceMetadata(config);

export default function AmplifyFlowPage() {
  return <ServiceLandingTemplate config={config} />;
}
