import { SectionPage } from "@/components/SectionPage";

export default function DynamicSectionPage({ params }: { params: { slug: string } }) {
  return <SectionPage slug={params.slug} />;
}
