import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
    title: "Contact – Petuk",
    description:
        "Get in touch with Petuk. Find our location, opening hours, and send us a message.",
};

export default function ContactPage() {
    return (
        <div className="bg-transparent">
            <PageHero
                title="Contact Us"
                subtitle="We're always happy to hear from you."
                image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
            />
            <ContactSection />
        </div>
    );
}
