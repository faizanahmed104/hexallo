import { ImageCardRow } from "@/components/common/image-card-row";
import { GLOBAL_HIGHLIGHTS_DATA } from "./constant";

export function GlobalHighlightsSection() {
  return (
    <section className="mt-12 w-full flex flex-col max-[640px]:px-4">
      <ImageCardRow cards={GLOBAL_HIGHLIGHTS_DATA} title="Global Highlights" />
    </section>
  );
}
