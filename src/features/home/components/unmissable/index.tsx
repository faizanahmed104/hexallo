import { CardRow } from "@/components/common/card-row";
import { UNMISSABLE_DATA } from "./constant";

export function UnmissableSection() {
  return (
    <section className="w-full mt-10">
      <CardRow
        title="Unmissable"
        data={UNMISSABLE_DATA}
        bgCard="#FAF8ED"
        cardShadow={false}
      />
    </section>
  );
}
