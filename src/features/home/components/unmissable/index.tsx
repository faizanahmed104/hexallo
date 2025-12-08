import { CardRow } from "@/components/common/card-row";
import { UNMISSABLE_DATA } from "./constant";

export function UnmissableSection() {
  return (
    <section className="mt-7 flex justify-center max-[640px]:px-4">
      <CardRow
        title="Unmissable"
        data={UNMISSABLE_DATA}
        bgCard="#FAF8ED"
        cardShadow={false}
      />
    </section>
  );
}
