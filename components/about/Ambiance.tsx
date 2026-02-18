import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";

const ambianceImages = [
    {
        src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
        alt: "Restaurant dining area",
        className: "col-span-2 row-span-2",
    },
    {
        src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=80",
        alt: "Restaurant bar",
        className: "",
    },
    {
        src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80",
        alt: "Private dining",
        className: "",
    },
];

export default function Ambiance() {
    return (
        <section className="responsive-py bg-transparent">
            <div className="container mx-auto px-4">
                <AnimatedSection className="mb-16">
                    <SectionHeader
                        label="Our Space"
                        title="A Space Designed for Memories"
                        subtitle="From intimate dinners to celebratory gatherings, our ambiance sets the perfect stage."
                    />
                </AnimatedSection>

                <AnimatedSection>
                    <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-6 h-[500px]">
                        {ambianceImages.map((img, i) => (
                            <div
                                key={i}
                                className={`relative overflow-hidden rounded-[2rem] border border-white/5 shadow-2xl ${img.className}`}
                            >
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700 ease-in-out"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                            </div>
                        ))}
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}
