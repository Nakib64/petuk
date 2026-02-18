"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { menuItems, menuCategories, type MenuCategory, MenuItem } from "@/lib/menu-data";
import ModernFoodCard from "@/components/ui/ModernFoodCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { cn } from "@/lib/utils";

const BATCH_SIZE = 12;

export default function InfiniteMenuGrid() {
    const [activeCategory, setActiveCategory] = useState<MenuCategory | "All">("All");
    const [displayedItems, setDisplayedItems] = useState<MenuItem[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
    const currentX = useRef(0);
    const controls = useAnimation();

    const loaderRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);
    const constraintsRef = useRef<HTMLDivElement>(null);

    const handleNudge = (direction: "left" | "right") => {
        const step = 200;
        const targetX = direction === "left"
            ? Math.min(0, currentX.current + step)
            : Math.max(dragConstraints.left, currentX.current - step);

        controls.start({ x: targetX, transition: { type: "spring", damping: 25, stiffness: 200 } });
        currentX.current = targetX;
    };

    // Calculate drag constraints dynamically
    useEffect(() => {
        if (sliderRef.current && constraintsRef.current) {
            const sliderWidth = sliderRef.current.scrollWidth;
            const containerWidth = constraintsRef.current.offsetWidth;
            const scrollableWidth = sliderWidth - containerWidth;

            setDragConstraints({
                left: scrollableWidth > 0 ? -scrollableWidth : 0,
                right: 0
            });
        }
    }, [menuCategories]);

    const filterItems = useCallback((cat: MenuCategory | "All") => {
        return cat === "All"
            ? menuItems
            : menuItems.filter((i) => i.category === cat);
    }, []);

    // Initial load or category change
    useEffect(() => {
        setLoading(true);
        const filtered = filterItems(activeCategory);
        const initialBatch = filtered.slice(0, BATCH_SIZE);

        setDisplayedItems(initialBatch);
        setPage(1);
        setHasMore(filtered.length > BATCH_SIZE);
        setLoading(false);
    }, [activeCategory, filterItems]);

    const loadMore = useCallback(() => {
        if (loading || !hasMore) return;

        setLoading(true);

        // Simulate API delay for better UX feel
        setTimeout(() => {
            setDisplayedItems((prev) => {
                const filtered = filterItems(activeCategory);
                const nextBatch = filtered.slice(page * BATCH_SIZE, (page + 1) * BATCH_SIZE);

                if (nextBatch.length > 0) {
                    setPage((p) => p + 1);
                    setHasMore(filtered.length > (page + 1) * BATCH_SIZE);
                    return [...prev, ...nextBatch];
                } else {
                    setHasMore(false);
                    return prev;
                }
            });
            setLoading(false);
        }, 600);
    }, [loading, hasMore, activeCategory, page, filterItems]);

    useEffect(() => {
        const currentLoader = loaderRef.current;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore) {
                    loadMore();
                }
            },
            { threshold: 1.0 }
        );

        if (currentLoader) {
            observer.observe(currentLoader);
        }

        return () => {
            if (currentLoader) observer.unobserve(currentLoader);
        };
    }, [loadMore, hasMore]);

    return (
        <section className="py-16 bg-transparent min-h-screen relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                {/* Custom Framer Motion Category Slider */}
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-2xl select-none">
                    <div className="flex items-center gap-3">
                        {/* Left Arrow */}
                        <button
                            onClick={() => handleNudge("left")}
                            className="glass-morphism rounded-full p-4 text-white/40 hover:text-white hover:bg-white/10 transition-all shrink-0 active:scale-95 shadow-xl border-white/5"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div
                            ref={constraintsRef}
                            className="glass-morphism rounded-full p-2 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] border-white/10 relative overflow-hidden h-[64px] flex-1 flex items-center"
                        >
                            <motion.div
                                ref={sliderRef}
                                drag="x"
                                animate={controls}
                                onUpdate={(latest) => {
                                    if (typeof latest.x === "number") {
                                        currentX.current = latest.x;
                                    }
                                }}
                                dragConstraints={dragConstraints}
                                dragElastic={0.15}
                                dragTransition={{ power: 0.2, timeConstant: 200 }}
                                className="flex items-center gap-2 cursor-grab active:cursor-grabbing px-6"
                            >
                                {["All", ...menuCategories].map((cat) => {
                                    const isActive = activeCategory === cat;
                                    return (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveCategory(cat as any)}
                                            className={cn(
                                                "relative px-7 py-2.5 text-[10px] font-black uppercase tracking-[0.25em] transition-colors duration-500 shrink-0 outline-none",
                                                isActive ? "text-[var(--warm-black)]" : "text-white/40 hover:text-white/80"
                                            )}
                                        >
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeCategoryHighlight"
                                                    className="absolute inset-0 bg-[var(--gold)] rounded-full gold-glow"
                                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                                />
                                            )}
                                            <span className="relative z-10">{cat}</span>
                                        </button>
                                    );
                                })}
                            </motion.div>

                            {/* Smooth Edge Fades */}
                            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none rounded-l-full sm:hidden" />
                            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black/60 via-black/20 to-transparent pointer-events-none rounded-r-full sm:hidden" />
                        </div>

                        {/* Right Arrow */}
                        <button
                            onClick={() => handleNudge("right")}
                            className="glass-morphism rounded-full p-4 text-white/40 hover:text-white hover:bg-white/10 transition-all shrink-0 active:scale-95 shadow-xl border-white/5"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Grid - Optimized for Mobile Gaps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-16 sm:gap-y-24 pb-32">
                    <AnimatePresence>
                        {displayedItems.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: (idx % BATCH_SIZE) * 0.05 }}
                            >
                                <ModernFoodCard item={item} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Loader Trigger */}
                <div ref={loaderRef} className="flex flex-col items-center justify-center py-10 gap-4">
                    {loading && (
                        <>
                            <Loader2 className="w-8 h-8 text-[var(--gold)] animate-spin" />
                            <p className="text-[var(--gold-dark)] text-xs font-bold uppercase tracking-widest">Loading fresh flavors...</p>
                        </>
                    )}
                    {!hasMore && displayedItems.length > 0 && (
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-px w-20 bg-[var(--gold)]/30" />
                            <p className="text-muted-foreground text-xs font-medium italic">You&apos;ve reached the heart of our menu.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
