import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import InfiniteMenuGrid from "@/components/menu/InfiniteMenuGrid";

export const metadata: Metadata = {
    title: "Menu – Petuk",
    description:
        "Explore Petuk's full menu featuring starters, main courses, signature dishes, fast food, beverages, and desserts.",
};

export default function MenuPage() {
    return (
        <div className="bg-transparent">
            <PageHero
                title="Our Menu"
                subtitle="Explore a world of flavors crafted with passion and precision."
                image="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1920&q=80"
            />
            <InfiniteMenuGrid />
        </div>
    );
}
