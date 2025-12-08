import { FOR_YOU_DATA } from "./constant";
import { CardRow } from "@/components/common/card-row";

export function ForYouSection() {
  return (
    <section className="w-full mt-10">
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
