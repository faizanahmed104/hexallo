import { SPOTLIGHT_DATA } from "./constant";
import { CardRow } from "@/components/common/card-row";

export function SpotlightSection() {
  return (
    <section className="mt-7 flex justify-center max-[640px]:px-4">
      <CardRow
        title="Tonight's Spotlight"
        data={SPOTLIGHT_DATA}
        bgCard="#FAF8ED"
        cardShadow={false}
      />
    </section>
  );
}
