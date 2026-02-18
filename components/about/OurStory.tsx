import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";

export default function OurStory() {
    return (
        <section className="responsive-py bg-transparent">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image */}
                    <AnimatedSection direction="left">
                        <div className="relative">
                            <div className="relative h-[500px] rounded-[2rem] overflow-hidden shadow-2xl border border-white/5">
                                <Image
                                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80"
                                    alt="Petuk restaurant interior"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Floating badge */}
                            <div className="absolute -bottom-6 -right-6 glass-morphism rounded-[1.5rem] p-6 shadow-2xl gold-glow border-white/10">
                                <p className="font-display text-5xl font-black text-[var(--gold)] italic leading-none">10+</p>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mt-2">Years of Excellence</p>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Text */}
                    <AnimatedSection direction="right" className="space-y-8">
                        <SectionHeader
                            label="Our Story"
                            title="A Passion for Culinary Excellence"
                            align="left"
                        />
                        <div className="space-y-6">
                            <p className="text-white/80 leading-relaxed text-lg font-medium italic">
                                Petuk was born from a simple belief — that great food has the
                                power to bring people together.
                            </p>
                            <p className="text-white/60 leading-relaxed">
                                Founded in 2014 by Chef Arif Rahman, our restaurant started as a small family kitchen with big
                                dreams and even bigger flavors. Over the years, we&apos;ve grown into a beloved dining destination,
                                but our core values remain unchanged: fresh ingredients, honest
                                cooking, and heartfelt hospitality.
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/5">
                            {[
                                { value: "10+", label: "Years Experience" },
                                { value: "50+", label: "Menu Items" },
                                { value: "10K+", label: "Happy Guests" },
                            ].map((stat) => (
                                <div key={stat.label} className="space-y-2">
                                    <p className="font-display text-4xl font-black text-[var(--gold)] italic">
                                        {stat.value}
                                    </p>
                                    <p className="text-[9px] font-black uppercase tracking-widest text-white/40">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
