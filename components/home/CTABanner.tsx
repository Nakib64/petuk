import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function CTABanner() {
    return (
        <section className="relative py-28 overflow-hidden">
            <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
                alt="Petuk restaurant interior"
                fill
                className="object-cover"
            />
            <div className="absolute inset-0 bg-black/65" />

            <div className="relative z-10 container mx-auto px-4 text-center text-white">
                <AnimatedSection>
                    <span className="text-[var(--gold)] text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">
                        Reserve Your Spot
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                        Reserve Your Table Tonight
                    </h2>
                    <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
                        Join us for an unforgettable evening. Book your table now and let us
                        take care of the rest.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            asChild
                            size="lg"
                            className="bg-[var(--gold)] text-[var(--warm-black)] hover:bg-[var(--gold-light)] font-semibold text-base px-10"
                        >
                            <Link href="/reservation">Book a Table</Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-white/50 text-white bg-white/10 hover:bg-white/20 font-semibold text-base px-10"
                        >
                            <Link href="/contact">Contact Us</Link>
                        </Button>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}
