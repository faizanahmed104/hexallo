import { ImageCardRow } from "@/components/common/image-card-row";
import { HIDDEN_GEMS } from "./constant";

export function HiddenGemsSection() {
  return (
    <section className="mt-12 w-full flex flex-col max-[640px]:px-4">
      <ImageCardRow
        cards={HIDDEN_GEMS}
        title="Discover Hidden Gems"
        mobileLayout="slider"
      />
    </section>
  );
}
