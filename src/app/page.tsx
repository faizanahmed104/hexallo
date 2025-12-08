import type { Metadata } from "next";
import { Shell, Constrained } from "@/components/layout/Shell";
import { MainHeader } from "@/components/layout/MainHeader";
import { MainFooter } from "@/components/layout/MainFooter";
import HomePage from "./(Home)/page";

export const metadata: Metadata = {
  title: "Hexallo – Discover, Book & Enjoy",
  description: "Discover, book & enjoy what's happening around you.",
};

export default function Page() {
  return (
    <Shell>
      <Constrained>
        <MainHeader />
      </Constrained>

      <main className="pb-12">
        <HomePage />
      </main>

      <Constrained>
        <MainFooter />
      </Constrained>
    </Shell>
  );
}
