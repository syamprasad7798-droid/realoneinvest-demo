import { JsonLd } from "@/components/site/jsonld";
import { organizationGraph } from "@/lib/schema";

/** Site-wide entity graph (Organization, office, founder, website): see lib/schema.ts. */
export function OrgJsonLd() {
  return <JsonLd data={organizationGraph()} />;
}
