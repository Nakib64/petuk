"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetClose,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/menu", label: "Menu" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                scrolled
                    ? "bg-[var(--warm-black)]/95 backdrop-blur-md shadow-lg py-3"
                    : "bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="font-display text-2xl font-bold text-[var(--gold)]">
                        Petuk
                    </span>
                    <span className="text-white/60 text-xs tracking-[0.3em] uppercase mt-1">
                        Fine Dining
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "text-sm tracking-wide transition-colors duration-200 relative group",
                                pathname === link.href
                                    ? "text-[var(--gold)]"
                                    : "text-white/80 hover:text-[var(--gold)]"
                            )}
                        >
                            {link.label}
                            <span
                                className={cn(
                                    "absolute -bottom-1 left-0 h-px bg-[var(--gold)] transition-all duration-300",
                                    pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                                )}
                            />
                        </Link>
                    ))}
                </nav>

                {/* CTA + Mobile Menu */}
                <div className="flex items-center gap-2 lg:gap-3">
                    <Button
                        asChild
                        className="hidden lg:flex bg-[var(--gold)] text-[var(--warm-black)] hover:bg-[var(--gold-light)] font-black uppercase tracking-tighter text-xs px-6 py-5 rounded-xl gold-glow"
                    >
                        <Link href="/reservation">Book a Table</Link>
                    </Button>

                    {/* Mobile hamburger */}
                    <div className="md:hidden">
<Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="lg:hidden text-white hover:bg-white/10 mobile-touch-area"
                            >
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="bg-black/40 backdrop-blur-3xl border-white/5 w-[85%] max-w-sm rounded-l-[3rem] p-0 overflow-hidden"
                        >
                            {/* Accessibility Titles */}
                            <SheetTitle className="sr-only">Navigaton Menu</SheetTitle>
                            <SheetDescription className="sr-only">
                                Access our main pages, menu, and reservation system.
                            </SheetDescription>
                            <div className="h-full flex flex-col p-8 sm:p-12 relative">
                                <div className="absolute top-[-10%] right-[-10%] w-[200px] h-[200px] bg-[var(--gold)]/10 rounded-full blur-[80px]" />

                                <div className="flex flex-col gap-12 mt-12 relative z-10">
                                    <Link href="/" className="flex flex-col">
                                        <span className="font-display text-4xl font-black text-[var(--gold)] leading-none italic">
                                            Petuk
                                        </span>
                                        <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em] mt-2">
                                            Excellence in taste
                                        </span>
                                    </Link>

                                    <nav className="flex flex-col gap-2">
                                        {navLinks.map((link) => (
                                            <SheetClose asChild key={link.href}>
                                                <Link
                                                    href={link.href}
                                                    className={cn(
                                                        "text-2xl font-display font-bold py-4 transition-all duration-300 border-b border-white/5",
                                                        pathname === link.href
                                                            ? "text-[var(--gold)] pl-2"
                                                            : "text-white/60 hover:text-white"
                                                    )}
                                                >
                                                    {link.label}
                                                </Link>
                                            </SheetClose>
                                        ))}
                                    </nav>

                                    <div className="mt-8">
                                        <SheetClose asChild>
                                            <Button
                                                asChild
                                                className="w-full bg-[var(--gold)] text-[var(--warm-black)] hover:bg-[var(--gold-light)] font-black uppercase tracking-tighter py-8 rounded-2xl text-lg shadow-[0_10px_30px_-10px_rgba(var(--gold-rgb),0.3)]"
                                            >
                                                <Link href="/reservation">Reserve Now</Link>
                                            </Button>
                                        </SheetClose>
                                    </div>
                                </div>

                                <div className="mt-auto text-[10px] font-black uppercase tracking-widest text-white/20">
                                    Petuk Fine Dining © 2026
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                    </div>
                    
                </div>
            </div>
        </header>
    );
}
