import { ImageCardRow } from "@/components/common/image-card-row";
import { GLOBAL_HIGHLIGHTS_DATA } from "./constant";

export function GlobalHighlightsSection() {
  return (
    <section className="mt-12 w-full">
      <ImageCardRow cards={GLOBAL_HIGHLIGHTS_DATA} title="Global Highlights" />
    </section>
  );
}
