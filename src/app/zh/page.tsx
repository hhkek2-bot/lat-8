import { LocalizedLandingPage } from "@/components/LocalizedLandingPage";
import { buildLocalizedPageMetadata } from "@/data/seo";
import { localizedContent } from "@/data/translations";

const t = localizedContent.zh;

export const metadata = buildLocalizedPageMetadata({
  title: t.homeMeta.title,
  description: t.homeMeta.description,
  path: t.homePath,
  locale: t.ogLocale,
  hreflangBase: "",
  absoluteTitle: true,
});

export default function ChineseHomePage() {
  return <LocalizedLandingPage locale="zh" />;
}
