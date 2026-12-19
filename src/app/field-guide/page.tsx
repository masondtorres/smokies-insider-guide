import type { Metadata } from "next";
import { FieldGuide } from "@/components/field-guide";
import { fieldGuideCopy } from "@/data/localized-field-guide";
import { fieldGuideAlternates } from "@/lib/visitor-language";

export const metadata: Metadata = {
  title: fieldGuideCopy.en.title,
  description: fieldGuideCopy.en.description,
  alternates: { canonical: "/field-guide", languages: fieldGuideAlternates },
};

export default function FieldGuidePage() { return <FieldGuide />; }
