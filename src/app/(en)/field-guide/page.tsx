import { FieldGuide } from "@/components/field-guide";
import { JsonLd } from "@/components/guide";
import { fieldGuideCopy } from "@/data/localized-field-guide";
import { visitorMetadata, visitorPageSchema } from "@/lib/visitor-seo";

const copy = { ...fieldGuideCopy.en, locale: "en", page: "field-guide" } as const;
export const metadata = visitorMetadata(copy);

export default function FieldGuidePage() {
  return <><JsonLd data={visitorPageSchema(copy)} /><FieldGuide /></>;
}
