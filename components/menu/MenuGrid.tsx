"use client";

import { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { menuItems, menuCategories, type MenuCategory } from "@/lib/menu-data";

function MenuCard({ item }: { item: (typeof menuItems)[0] }) {
    return (
        <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-md transition-all duration-300 bg-white">
            <div className="relative h-48 overflow-hidden">
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {item.badge && (
                    <div className="absolute top-3 left-3">
                        <Badge className="bg-[var(--gold)] text-[var(--warm-black)] font-semibold text-xs">
                            {item.badge}
                        </Badge>
                    </div>
                )}
            </div>
            <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-display text-base font-semibold text-[var(--dark-brown)] leading-tight">
                        {item.name}
                    </h3>
                    <span className="text-[var(--gold)] font-bold text-sm shrink-0">
                        ${item.price.toFixed(2)}
                    </span>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                    {item.description}
                </p>
            </CardContent>
        </Card>
    );
}

export default function MenuGrid() {
    const [activeCategory, setActiveCategory] = useState<MenuCategory>("Starters");

    const filtered = menuItems.filter((item) => item.category === activeCategory);

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <Tabs
                    value={activeCategory}
                    onValueChange={(v) => setActiveCategory(v as MenuCategory)}
                >
                    {/* Category Tabs */}
                    <div className="sticky top-16 z-30 bg-[var(--cream)] py-4 mb-10">
                        <TabsList className="flex flex-wrap gap-2 h-auto bg-transparent justify-center">
                            {menuCategories.map((cat) => (
                                <TabsTrigger
                                    key={cat}
                                    value={cat}
                                    className="rounded-full px-5 py-2 text-sm font-medium border border-[var(--gold)]/30 data-[state=active]:bg-[var(--gold)] data-[state=active]:text-[var(--warm-black)] data-[state=active]:border-[var(--gold)] hover:border-[var(--gold)] transition-all"
                                >
                                    {cat}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </div>

                    {/* Menu Items */}
                    {menuCategories.map((cat) => (
                        <TabsContent key={cat} value={cat}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {menuItems
                                    .filter((item) => item.category === cat)
                                    .map((item, i) => (
                                        <AnimatedSection key={item.id} delay={i * 0.08}>
                                            <MenuCard item={item} />
                                        </AnimatedSection>
                                    ))}
                            </div>
                        </TabsContent>
                    ))}
                </Tabs>
            </div>
        </section>
    );
}
