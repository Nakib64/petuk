"use client";

import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import Marquee from "react-fast-marquee";

const testimonials = [
    {
        name: "Sarah Mitchell",
        role: "Food Blogger",
        review:
            "Petuk is hands-down the best dining experience I've had this year. The Mixed Grill platter was absolutely divine, and the service was impeccable.",
        rating: 5,
        avatar: "SM",
    },
    {
        name: "James Thornton",
        role: "Regular Customer",
        review:
            "I come here every Friday with my family. The ambiance is warm, the food is consistently excellent, and the staff always makes us feel at home.",
        rating: 5,
        avatar: "JT",
    },
    {
        name: "Anika Rahman",
        role: "Food Critic",
        review:
            "The Chef's Special Curry is a masterpiece. Complex flavors, perfect balance of spices, and a presentation that rivals fine dining establishments worldwide.",
        rating: 5,
        avatar: "AR",
    },
    {
        name: "David Chen",
        role: "Culinary Enthusiast",
        review:
            "The attention to detail here is remarkable. From the presentation to the wine pairings, every element is curated for maximum satisfaction.",
        rating: 5,
        avatar: "DC",
    },
    {
        name: "Linda Wu",
        role: "Travel Journalist",
        review:
            "A hidden gem that deserves all the spotlight. The glass architecture and the immersive background images make the meal feel like a journey.",
        rating: 5,
        avatar: "LW",
    },
];

export default function Testimonials() {
    return (
        <section className="responsive-py bg-transparent overflow-hidden">
            <div className="container mx-auto px-4 mb-16">
                <AnimatedSection>
                    <SectionHeader
                        label="Guest Reviews"
                        title="What Our Guests Say"
                        subtitle="Real stories from people who love dining with us."
                    />
                </AnimatedSection>
            </div>

            <div className="relative">
                {/* Fading Edges */}
                <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-black/40 via-black/10 to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-black/40 via-black/10 to-transparent z-10 pointer-events-none" />

                <Marquee
                    gradient={false}
                    speed={45}
                    pauseOnHover={true}
                    className="py-10"
                >
                    {testimonials.map((t, i) => (
                        <div key={`${t.name}-${i}`} className="mx-6 w-[400px]">
                            <Card className="border-0 glass-card h-full transition-all duration-500 hover:scale-[1.02] hover:bg-white/10">
                                <CardContent className="p-8 flex flex-col gap-6 h-full">
                                    {/* Author */}
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full glass-morphism flex items-center justify-center text-[var(--gold)] font-black text-sm border-white/20">
                                            {t.avatar}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white tracking-wide">{t.name}</p>
                                            <p className="text-[var(--gold)] text-[10px] font-black uppercase tracking-widest">
                                                {t.role}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Stars */}
                                    <div className="flex gap-1">
                                        {Array.from({ length: t.rating }).map((_, j) => (
                                            <Star
                                                key={j}
                                                className="w-3 h-3 fill-[var(--gold)] text-[var(--gold)]"
                                            />
                                        ))}
                                    </div>

                                    {/* Review */}
                                    <p className="text-white/80 text-sm leading-relaxed flex-1 italic font-medium">
                                        &ldquo;{t.review}&rdquo;
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    );
}
