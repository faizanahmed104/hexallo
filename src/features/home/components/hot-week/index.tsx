import { HOT_WEEK_DATA } from "./constant";
import { CardRow } from "@/components/common/card-row";

export function HotWeekSection() {
  return (
    <section className="w-full mt-10">
      <CardRow
        title="Hot This Week"
        data={HOT_WEEK_DATA}
        bgCard="#FAF8ED"
        cardShadow={false}
      />
    </section>
  );
}
