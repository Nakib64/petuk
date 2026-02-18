import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
    title: "Gallery – Petuk",
    description:
        "Browse Petuk's gallery of mouth-watering dishes and elegant restaurant ambiance.",
};

export default function GalleryPage() {
    return (
        <div className="bg-transparent">
            <PageHero
                title="Gallery"
                subtitle="A visual journey through our food and ambiance."
                image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
            />
            <GalleryGrid />
        </div>
    );
}
