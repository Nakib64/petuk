"use client";

import { useEffect, useState } from "react";
import { menuItems, MealTime } from "@/lib/menu-data";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ModernFoodCard from "@/components/ui/ModernFoodCard";
import { motion, AnimatePresence } from "framer-motion";
import { Clock } from "lucide-react";

export default function MealTimeSection() {
    const [mealTime, setMealTime] = useState<MealTime>("lunch");
    const [greeting, setGreeting] = useState("");

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) {
            setMealTime("morning");
            setGreeting("Good Morning");
        } else if (hour >= 12 && hour < 17) {
            setMealTime("lunch");
            setGreeting("Good Afternoon");
        } else if (hour >= 17 && hour < 21) {
            setMealTime("evening");
            setGreeting("Good Evening");
        } else {
            setMealTime("dinner");
            setGreeting("Night Snack time");
        }
    }, []);

    const filteredItems = menuItems.filter((item) => item.mealTime.includes(mealTime)).slice(0, 4);

    return (
        <section className="responsive-py bg-transparent relative overflow-hidden">
            <div className="container mx-auto px-4">
                <AnimatedSection className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-4 text-[var(--gold-dark)]">
                            <Clock className="w-5 h-5 animate-pulse" />
                            <span className="text-sm font-bold tracking-widest uppercase">{greeting}</span>
                        </div>
                        <SectionHeader
                            title={`Ready for ${mealTime === "morning" ? "Breakfast" : mealTime.charAt(0).toUpperCase() + mealTime.slice(1)}?`}
                            subtitle="We've curated the perfect dishes specifically for this time of day."
                            align="left"
                        />
                    </div>

                    <div className="flex gap-2">
                        {(["morning", "lunch", "evening", "dinner"] as MealTime[]).map((mt) => (
                            <button
                                key={mt}
                                onClick={() => setMealTime(mt)}
                                className={`px-2 lg:px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${mealTime === mt
                                    ? "bg-[var(--gold)] text-[var(--warm-black)] gold-glow"
                                    : "bg-white/50 text-[var(--dark-brown)] border border-white/20 hover:bg-white"
                                    }`}
                            >
                                {mt}
                            </button>
                        ))}
                    </div>
                </AnimatedSection>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-24">
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item, idx) => (
                            <motion.div
                                key={`${mealTime}-${item.id}`}
                                layout
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                            >
                                <ModernFoodCard item={item} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
