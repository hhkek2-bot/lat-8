import { LocalizedTransportPage } from "@/components/LocalizedTransportPage";
import { buildLocalizedPageMetadata } from "@/data/seo";
import { localizedContent } from "@/data/translations";

const t = localizedContent.zh;

export const metadata = buildLocalizedPageMetadata({
  title: t.transportMeta.title,
  description: t.transportMeta.description,
  path: t.transportPath,
  locale: t.ogLocale,
  hreflangBase: "transportation",
});

export default function ChineseTransportationPage() {
  return <LocalizedTransportPage locale="zh" />;
}
