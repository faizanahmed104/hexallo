import { HOT_WEEK_DATA } from "./constant";
import { CardRow } from "@/components/common/card-row";

export function HotWeekSection() {
  return (
    <section className="mt-7 flex justify-center max-[640px]:px-4">
      <CardRow
        title="Hot This Week"
        data={HOT_WEEK_DATA}
        bgCard="#FAF8ED"
        cardShadow={false}
      />
    </section>
  );
}
