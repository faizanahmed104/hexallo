import { GHANA_TOP_TEN_DATA } from "./constant";
import { CardRow } from "@/components/common/card-row";

export function GhanaTopTenSection() {
  return (
    <section className="w-full mt-12 flex flex-col max-[640px]:px-4">
      <CardRow title="Ghana's Top Ten" data={GHANA_TOP_TEN_DATA} />
    </section>
  );
}
