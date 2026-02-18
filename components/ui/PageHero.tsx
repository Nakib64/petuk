import Image from "next/image";

interface PageHeroProps {
    title: string;
    subtitle?: string;
    image: string;
}

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
    return (
        <section className="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
            <Image src={image} alt={title} fill priority className="object-cover" />
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 text-center text-white px-4">
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-3">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto">
                        {subtitle}
                    </p>
                )}
                <div className="flex items-center justify-center gap-2 mt-4">
                    <div className="h-px w-8 bg-[var(--gold)]" />
                    <div className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                    <div className="h-px w-8 bg-[var(--gold)]" />
                </div>
            </div>
        </section>
    );
}
