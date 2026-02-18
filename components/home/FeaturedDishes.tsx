import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowRight } from "lucide-react";

const featured = [
    {
        name: "Petuk Special Mixed Grill",
        description: "A grand platter of lamb chops, chicken tikka, seekh kebab, and grilled prawns.",
        price: "$18.99",
        badge: "Chef's Pick",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    },
    {
        name: "Grilled Chicken Steak",
        description: "Juicy grilled chicken breast with roasted vegetables and peppercorn sauce.",
        price: "$14.99",
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=800&q=80",
    },
    {
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a molten center, served with vanilla ice cream.",
        price: "$5.99",
        badge: "Fan Favorite",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80",
    },
];

export default function FeaturedDishes() {
    return (
        <section className="py-24 bg-[var(--cream)]">
            <div className="container mx-auto px-4">
                <AnimatedSection className="mb-14">
                    <SectionHeader
                        label="Our Specialties"
                        title="Featured Dishes"
                        subtitle="Handpicked by our chef — dishes that define the Petuk experience."
                    />
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featured.map((dish, i) => (
                        <AnimatedSection key={dish.name} delay={i * 0.15}>
                            <Card className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src={dish.image}
                                        alt={dish.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-3 left-3">
                                        <Badge className="bg-[var(--gold)] text-[var(--warm-black)] font-semibold text-xs">
                                            {dish.badge}
                                        </Badge>
                                    </div>
                                </div>
                                <CardContent className="p-5">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <h3 className="font-display text-lg font-semibold text-[var(--dark-brown)] leading-tight">
                                            {dish.name}
                                        </h3>
                                        <span className="text-[var(--gold)] font-bold text-base shrink-0">
                                            {dish.price}
                                        </span>
                                    </div>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {dish.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    ))}
                </div>

                <AnimatedSection delay={0.4} className="mt-12 text-center">
                    <Button
                        asChild
                        variant="outline"
                        className="border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--warm-black)] font-semibold"
                    >
                        <Link href="/menu">
                            View Full Menu <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </Button>
                </AnimatedSection>
            </div>
        </section>
    );
}
