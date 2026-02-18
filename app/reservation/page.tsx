import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ReservationForm from "@/components/reservation/ReservationForm";

export const metadata: Metadata = {
    title: "Reservation – Petuk",
    description:
        "Book your table at Petuk. Reserve your dining experience online in minutes.",
};

export default function ReservationPage() {
    return (
        <div className="bg-transparent">
            <PageHero
                title="Book a Table"
                subtitle="Reserve your perfect dining experience at Petuk."
                image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
            />
            <ReservationForm />
        </div>
    );
}
