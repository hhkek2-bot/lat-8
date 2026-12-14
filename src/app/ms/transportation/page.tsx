import { LocalizedTransportPage } from "@/components/LocalizedTransportPage";
import { buildLocalizedPageMetadata } from "@/data/seo";
import { localizedContent } from "@/data/translations";

const t = localizedContent.ms;

export const metadata = buildLocalizedPageMetadata({
  title: t.transportMeta.title,
  description: t.transportMeta.description,
  path: t.transportPath,
  locale: t.ogLocale,
  hreflangBase: "transportation",
});

export default function MalayTransportationPage() {
  return <LocalizedTransportPage locale="ms" />;
}
