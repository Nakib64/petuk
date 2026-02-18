import type { Metadata } from "next";
import OurStory from "@/components/about/OurStory";
import OurValues from "@/components/about/OurValues";
import Ambiance from "@/components/about/Ambiance";
import CTABanner from "@/components/home/CTABanner";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
    title: "About Us – Petuk",
    description:
        "Learn about Petuk's story, our passion for culinary excellence, and the values that drive us to create unforgettable dining experiences.",
};

export default function AboutPage() {
    return (
        <>
            <PageHero
                title="Our Story"
                subtitle="A decade of passion, flavor, and unforgettable moments."
                image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
            />
            <OurStory />
            <OurValues />
            <Ambiance />
            <CTABanner />
        </>
    );
}
