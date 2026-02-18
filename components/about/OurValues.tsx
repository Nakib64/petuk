import { Heart, Award, Users } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";

const values = [
    {
        icon: Heart,
        title: "Quality",
        description:
            "We never compromise on quality. Every ingredient is carefully selected, every dish meticulously prepared.",
    },
    {
        icon: Award,
        title: "Passion",
        description:
            "Cooking is our art form. Our chefs pour creativity and love into every plate that leaves our kitchen.",
    },
    {
        icon: Users,
        title: "Community",
        description:
            "We believe food is a shared experience. Petuk is a place where memories are made and friendships flourish.",
    },
];

export default function OurValues() {
    return (
        <section className="responsive-py bg-transparent">
            <div className="container mx-auto px-4">
                <AnimatedSection className="mb-16">
                    <SectionHeader
                        label="What We Stand For"
                        title="Our Core Values"
                        subtitle="The principles that guide everything we do at Petuk."
                    />
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((v, i) => (
                        <AnimatedSection key={v.title} delay={i * 0.15}>
                            <div className="glass-card rounded-[2rem] p-10 border-white/5 hover:border-white/10 transition-all duration-500 text-center space-y-6 group h-full flex flex-col items-center justify-center">
                                <div className="w-20 h-20 rounded-full bg-[var(--gold)]/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-[var(--gold)]/10 transition-all duration-500">
                                    <v.icon className="w-10 h-10 text-[var(--gold)] gold-glow" />
                                </div>
                                <div className="space-y-3">
                                    <h3 className="font-display text-2xl font-black text-white/90 italic tracking-tight">
                                        {v.title}
                                    </h3>
                                    <p className="text-white/50 text-sm leading-relaxed font-medium">
                                        {v.description}
                                    </p>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
