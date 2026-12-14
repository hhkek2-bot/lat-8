import { LocalizedForkliftPage } from "@/components/LocalizedForkliftPage";
import { buildLocalizedPageMetadata } from "@/data/seo";
import { localizedContent } from "@/data/translations";

const t = localizedContent.ms;

export const metadata = buildLocalizedPageMetadata({
  title: t.forkliftMeta.title,
  description: t.forkliftMeta.description,
  path: t.forkliftPath,
  locale: t.ogLocale,
  hreflangBase: "forklift-rental",
});

export default function MalayForkliftRentalPage() {
  return <LocalizedForkliftPage locale="ms" />;
}
