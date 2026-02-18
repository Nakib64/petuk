import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/menu", label: "Our Menu" },
    { href: "/gallery", label: "Gallery" },
    { href: "/reservation", label: "Reservation" },
    { href: "/contact", label: "Contact" },
];

const socialLinks = [
    { href: "#", icon: Facebook, label: "Facebook" },
    { href: "#", icon: Instagram, label: "Instagram" },
    { href: "#", icon: Twitter, label: "Twitter" },
    { href: "#", icon: Youtube, label: "YouTube" },
];

export default function Footer() {
    return (
        <footer className="bg-transparent text-white/80 border-t border-white/10 relative z-10 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/">
                            <span className="font-display text-3xl font-bold text-[var(--gold)]">
                                Petuk
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed text-white/60">
                            Experience the art of fine dining. Every dish tells a story of
                            passion, quality, and culinary excellence.
                        </p>
                        <div className="flex gap-3 pt-2">
                            {socialLinks.map(({ href, icon: Icon, label }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
                                >
                                    <Icon className="w-4 h-4" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="font-display text-lg font-semibold text-white">
                            Quick Links
                        </h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/60 hover:text-[var(--gold)] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="font-display text-lg font-semibold text-white">
                            Contact
                        </h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-sm text-white/60">
                                <MapPin className="w-4 h-4 text-[var(--gold)] mt-0.5 shrink-0" />
                                123 Gourmet Street, Dhaka 1200, Bangladesh
                            </li>
                            <li className="flex items-center gap-3 text-sm text-white/60">
                                <Phone className="w-4 h-4 text-[var(--gold)] shrink-0" />
                                +880 1700-000000
                            </li>
                            <li className="flex items-center gap-3 text-sm text-white/60">
                                <Mail className="w-4 h-4 text-[var(--gold)] shrink-0" />
                                hello@petuk.com
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div className="space-y-4">
                        <h3 className="font-display text-lg font-semibold text-white">
                            Opening Hours
                        </h3>
                        <ul className="space-y-2">
                            {[
                                { day: "Mon – Thu", time: "11:00 AM – 10:00 PM" },
                                { day: "Fri – Sat", time: "11:00 AM – 11:30 PM" },
                                { day: "Sunday", time: "12:00 PM – 9:00 PM" },
                            ].map(({ day, time }) => (
                                <li key={day} className="flex items-start gap-3 text-sm">
                                    <Clock className="w-4 h-4 text-[var(--gold)] mt-0.5 shrink-0" />
                                    <span>
                                        <span className="text-white/80">{day}</span>
                                        <br />
                                        <span className="text-white/50">{time}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <Separator className="my-10 bg-white/10" />

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
                    <p>© {new Date().getFullYear()} Petuk. All rights reserved.</p>
                    <p>Crafted with ❤️ for food lovers</p>
                </div>
            </div>
        </footer>
    );
}
