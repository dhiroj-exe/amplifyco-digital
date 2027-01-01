import ServiceLandingTemplate, {
  buildServiceMetadata,
} from "@/components/services/ServiceLandingTemplate";
import { SERVICE_PAGES } from "@/lib/service-pages-data";

const config = SERVICE_PAGES["/services/social-media-marketing"];

export const metadata = buildServiceMetadata(config);

export default function SocialMediaMarketingPage() {
  return <ServiceLandingTemplate config={config} />;
}
