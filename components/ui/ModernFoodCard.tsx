"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import SafeImage from "@/components/ui/SafeImage";
import { MenuItem } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

interface ModernFoodCardProps {
    item: MenuItem;
    className?: string;
}

export default function ModernFoodCard({ item, className }: ModernFoodCardProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={cn("group h-full", className)}
        >
            <Card className="relative h-full p-0 overflow-hidden border-0 bg-transparent glass-card rounded-[2rem] transition-all duration-500">
                <CardContent className="p-0 flex flex-col h-full">
                    {/* Image Container */}
                    <div className="relative w-full aspect-[16/11] overflow-hidden">
                        <SafeImage
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        {item.badge && (
                            <div className="absolute top-4 left-4 z-10">
                                <Badge className="bg-[var(--gold)] text-[var(--warm-black)] border-0 h-6 text-[10px] font-black uppercase tracking-widest px-3 gold-glow">
                                    {item.badge}
                                </Badge>
                            </div>
                        )}
                    </div>

                    {/* Ultra-Minimal Content */}
                    <div className="p-6 flex flex-col items-center text-center">
                        <span className="text-[var(--gold)] text-[9px] font-black tracking-[0.3em] uppercase mb-1 opacity-80">
                            {item.category}
                        </span>

                        <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-[var(--gold)] transition-colors line-clamp-1 italic">
                            {item.name}
                        </h3>

                        <div className="h-px w-8 bg-[var(--gold)]/30 mb-4" />

                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-display font-black text-[var(--gold)] animate-gold-pulse">
                                ${item.price.toFixed(2)}
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
