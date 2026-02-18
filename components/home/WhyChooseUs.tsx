import { Leaf, ChefHat, Sparkles, Clock } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";

const highlights = [
    {
        icon: Leaf,
        title: "Fresh Ingredients",
        description: "We source only the finest seasonal ingredients from local farms and trusted suppliers.",
    },
    {
        icon: ChefHat,
        title: "Expert Chefs",
        description: "Our culinary team brings decades of experience from world-renowned kitchens.",
    },
    {
        icon: Sparkles,
        title: "Cozy Ambiance",
        description: "Dine in an elegantly designed space that blends warmth with modern sophistication.",
    },
    {
        icon: Clock,
        title: "Fast Service",
        description: "We respect your time — prompt, attentive service without compromising quality.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="responsive-py bg-transparent">
            <div className="container mx-auto px-4">
                <AnimatedSection className="mb-14">
                    <SectionHeader
                        label="Why Petuk"
                        title="Why Choose Us"
                        subtitle="We don't just serve food — we craft unforgettable experiences."
                        light
                    />
                </AnimatedSection>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {highlights.map((item, i) => (
                        <AnimatedSection key={item.title} delay={i * 0.1}>
                            <div className="group flex flex-col items-center text-center p-6 rounded-2xl border border-white/10 hover:border-[var(--gold)]/50 hover:bg-white/5 transition-all duration-300">
                                <div className="w-14 h-14 rounded-full bg-[var(--gold)]/10 flex items-center justify-center mb-5 group-hover:bg-[var(--gold)]/20 transition-colors">
                                    <item.icon className="w-7 h-7 text-[var(--gold)]" />
                                </div>
                                <h3 className="font-display text-lg font-semibold text-white mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
