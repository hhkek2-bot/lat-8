import { LocalizedForkliftPage } from "@/components/LocalizedForkliftPage";
import { buildLocalizedPageMetadata } from "@/data/seo";
import { localizedContent } from "@/data/translations";

const t = localizedContent.zh;

export const metadata = buildLocalizedPageMetadata({
  title: t.forkliftMeta.title,
  description: t.forkliftMeta.description,
  path: t.forkliftPath,
  locale: t.ogLocale,
  hreflangBase: "forklift-rental",
});

export default function ChineseForkliftRentalPage() {
  return <LocalizedForkliftPage locale="zh" />;
}
