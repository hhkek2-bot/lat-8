import Image from "next/image";
import { MEDIA_ASSETS, type MediaAssetKey } from "@/data/media";

interface MediaSlotProps {
  assetKey: MediaAssetKey;
  priority?: boolean;
  className?: string;
  aspectClassName?: string;
}

export function MediaSlot({
  assetKey,
  priority = false,
  className = "",
  aspectClassName = "aspect-[3/2]",
}: MediaSlotProps) {
  const asset = MEDIA_ASSETS[assetKey];

  return (
    <figure className={className}>
      <div className={`relative w-full overflow-hidden rounded-sm bg-slate-100 ${aspectClassName}`}>
        <Image
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          priority={priority}
          loading="eager"
          className="h-full w-full object-cover"
        />
      </div>
      {"captionNote" in asset && asset.captionNote && (
        <figcaption className="mt-2.5 text-[13px] leading-snug text-slate-600">
          {asset.captionNote}
        </figcaption>
      )}
    </figure>
  );
}
