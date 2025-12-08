import { EXCLUSIVE_CARDS } from "./constant";
import { SectionHeader } from "./SectionHeader";
import { ExclusiveCard } from "./ExclusiveCard";

export function ExclusiveSection() {
  return (
    <section className="w-full mt-10 flex flex-col max-[640px]:px-4">
      {/* Header */}
      <SectionHeader title="Exclusive" />

      {/* Responsive cards grid: 1 column on small screens, 2 on md+ */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        {EXCLUSIVE_CARDS.map((card) => (
          <ExclusiveCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}
