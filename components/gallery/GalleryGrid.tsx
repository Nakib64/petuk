import SafeImage from "@/components/ui/SafeImage";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";

const galleryImages = [
    {
        src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        alt: "Restaurant dining experience",
        tall: true,
    },
    {
        src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
        alt: "Mixed grill platter",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80",
        alt: "Cheesecake dessert",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
        alt: "Restaurant interior",
        tall: true,
    },
    {
        src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
        alt: "Margherita pizza",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
        alt: "Beef burger",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
        alt: "Restaurant ambiance",
        tall: true,
    },
    {
        src: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
        alt: "Creamy pasta",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80",
        alt: "Chocolate lava cake",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
        alt: "Restaurant overview",
        tall: true,
    },
    {
        src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80",
        alt: "Cold coffee",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800&q=80",
        alt: "Gourmet scallop appetizer",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1550966841-3ee7adac1af8?w=800&q=80",
        alt: "Elegant restaurant seating",
        tall: true,
    },
    {
        src: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=800&q=80",
        alt: "Chef plating a dish",
        tall: true,
    },
    {
        src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80",
        alt: "Barista crafting a cocktail",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80",
        alt: "Signature fine dining",
        tall: true,
    },
    {
        src: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80",
        alt: "Artisan seasonal salad",
        tall: false,
    },
    {
        src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80",
        alt: "Chef's special curry",
        tall: false,
    },
];

export default function GalleryGrid() {
    return (
        <section className="responsive-py bg-transparent min-h-screen">
            <div className="container mx-auto px-4">
                <AnimatedSection className="mb-20">
                    <SectionHeader
                        label="Our Gallery"
                        title="A Feast for the Eyes"
                        subtitle="Glimpses of our food, ambiance, and the moments that make Petuk special."
                    />
                </AnimatedSection>

                {/* Refined Masonry-style grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
                    {galleryImages.map((img, i) => (
                        <AnimatedSection key={i} delay={i * 0.05} className="break-inside-avoid">
                            <div className="group relative overflow-hidden rounded-[2.5rem] border border-white/5 shadow-2xl bg-white/5 backdrop-blur-sm">
                                <SafeImage
                                    src={img.src}
                                    alt={img.alt}
                                    width={600}
                                    height={img.tall ? 800 : 450}
                                    className="w-full h-auto object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                                />
                                {/* Premium Hover Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <p className="text-[var(--gold)] text-[10px] font-black uppercase tracking-[0.3em] mb-2 gold-glow">
                                            Discovery
                                        </p>
                                        <h3 className="text-white text-xl font-display font-black italic leading-tight">
                                            {img.alt}
                                        </h3>
                                    </div>
                                </div>
                                <div className="absolute inset-0 border-[8px] border-white/0 group-hover:border-white/5 transition-all duration-700 pointer-events-none rounded-[2.5rem]" />
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
