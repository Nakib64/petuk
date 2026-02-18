"use client";

import { motion } from "framer-motion";
import SafeImage from "@/components/ui/SafeImage";
import { menuItems } from "@/lib/menu-data";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/utils";

const topItems = menuItems.filter((i) => i.isTopItem);

export default function TopItemsGallery() {
    return (
        <section className="responsive-py bg-transparent relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[var(--gold)] rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[var(--gold)] rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <AnimatedSection className="mb-20">
                    <SectionHeader
                        label="Visual Feast"
                        title="Our Signature Creations"
                        subtitle="The absolute top-rated dishes carefully aestheticized for your eyes."
                        light
                    />
                </AnimatedSection>

                {/* Bento Grid Gallery */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
                    {topItems.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className={cn(
                                "group relative overflow-hidden rounded-3xl cursor-pointer",
                                idx === 0 && "md:col-span-2 md:row-span-2", // Big item
                                idx === 3 && "md:col-span-2", // Wide item
                                idx === 5 && "md:row-span-2", // Tall item
                            )}
                        >
                            <SafeImage
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay with details */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 p-8 flex flex-col justify-end">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileHover={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <span className="text-[var(--gold)] text-xs font-bold tracking-widest uppercase mb-2 block">
                                        {item.category}
                                    </span>
                                    <h3 className="font-display text-2xl font-bold text-white mb-1">
                                        {item.name}
                                    </h3>
                                    <p className="text-white/60 text-sm line-clamp-2">
                                        {item.description}
                                    </p>
                                </motion.div>
                            </div>

                            {/* Static Badge on Top */}
                            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full opacity-100 group-hover:opacity-0 transition-opacity">
                                <span className="text-white font-display text-sm font-bold">
                                    {item.price.toFixed(2)}$
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
