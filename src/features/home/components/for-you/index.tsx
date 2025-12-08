import { FOR_YOU_DATA } from "./constant";
import { CardRow } from "@/components/common/card-row";

export function ForYouSection() {
  return (
    <section className="w-full md:mt-10 flex flex-col max-[640px]:px-4">
      <CardRow
        title="For You"
        data={FOR_YOU_DATA}
        bgCard="#ffff"
        cardShadow={true}
        mobileLayout="slider"
      />
    </section>
  );
}
