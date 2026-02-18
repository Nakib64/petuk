"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85"
                alt="Petuk Restaurant ambiance"
                fill
                priority
                className="object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

            {/* Content */}
            <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-block text-[var(--gold)] text-xs font-semibold tracking-[0.3em] uppercase mb-4"
                >
                    Welcome to Petuk
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 tracking-tight italic"
                >
                    Experience the Art of{" "}
                    <span className="text-[var(--gold)] block sm:inline">Fine Dining</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
                >
                    Savor every moment with our expertly crafted dishes, warm ambiance,
                    and world-class hospitality.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.45 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center max-w-xs sm:max-w-none mx-auto"
                >
                    <Button
                        asChild
                        size="lg"
                        className="bg-[var(--gold)] text-[var(--warm-black)] hover:bg-[var(--gold-light)] font-black uppercase tracking-tighter text-sm px-8 py-7 rounded-2xl gold-glow transition-transform active:scale-95"
                    >
                        <Link href="/reservation">Book a Table</Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="border-white/20 text-white bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/40 font-black uppercase tracking-tighter text-sm px-8 py-7 rounded-2xl transition-transform active:scale-95"
                    >
                        <Link href="/menu">Explore Menu</Link>
                    </Button>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50"
            >
                <span className="text-xs tracking-widest uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    <ChevronDown className="w-5 h-5" />
                </motion.div>
            </motion.div>
        </section>
    );
}
