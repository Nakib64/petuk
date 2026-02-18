"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { Leaf, Award, Truck, Heart } from "lucide-react";

const steps = [
    {
        icon: Leaf,
        title: "Organic Sourcing",
        description: "We partner with local organic farms to ensure the freshest produce reaches our kitchen.",
    },
    {
        icon: Heart,
        title: "Careful Selection",
        description: "Every ingredient undergoes a rigorous quality check for peak ripeness and flavor profile.",
    },
    {
        icon: Award,
        title: "Masterful Prep",
        description: "Our chefs use artisanal techniques to preserve the natural goodness of every ingredient.",
    },
    {
        icon: Truck,
        title: "Table Delivery",
        description: "Freshly prepared and served within minutes to ensure the perfect dining temperature.",
    },
];

export default function FarmToTable() {
    return (
        <section className="responsive-py bg-transparent relative overflow-hidden">
            <div className="container mx-auto px-4">
                <AnimatedSection className="mb-20">
                    <SectionHeader
                        label="Our Philosophy"
                        title="From Nature to Your Plate"
                        subtitle="Understand the journey of flavor that makes every Petuk dish a masterpiece."
                        light={true}
                    />
                </AnimatedSection>

                <div className="relative">
                    {/* Connector Line */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[var(--gold)]/20 hidden lg:block -translate-y-1/2" />

                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                        {steps.map((step, idx) => (
                            <AnimatedSection key={step.title} delay={idx * 0.15} direction={idx % 2 === 0 ? "up" : "down"}>
                                <div className="relative z-10 flex flex-col items-center text-center group">
                                    <div className="w-20 h-20 rounded-2xl bg-[var(--cream)] flex items-center justify-center mb-6 group-hover:bg-[var(--gold)] transition-all duration-500 group-hover:-rotate-12 rotate-0 shadow-lg group-hover:gold-glow">
                                        <step.icon className="w-10 h-10 text-[var(--gold)] group-hover:text-[var(--warm-black)] transition-colors" />
                                    </div>
                                    <h3 className="font-display text-xl font-bold text-white/50 mb-3">{step.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed max-w-[250px]">{step.description}</p>

                                    {/* Decorative Number */}
                                    <span className="absolute -top-4 -right-4 text-6xl font-black text-black/5 pointer-events-none group-hover:text-[var(--gold)]/10 transition-colors">
                                        0{idx + 1}
                                    </span>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
