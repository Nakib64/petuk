"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Youtube, CheckCircle2, User } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const contactInfo = [
    {
        icon: MapPin,
        title: "Location",
        lines: ["123 Gourmet Street", "Dhaka 1200, Bangladesh"],
    },
    {
        icon: Phone,
        title: "Phone",
        lines: ["+880 1700-000000", "+880 1800-000000"],
    },
    {
        icon: Mail,
        title: "Email",
        lines: ["hello@petuk.com"],
    },
    {
        icon: Clock,
        title: "Hours",
        lines: ["Mon–Sat: 11AM – 11PM", "Sun: 12PM – 10PM"],
    },
];

const socials = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Youtube, label: "YouTube", href: "#" },
];

const inputClasses = "bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[var(--gold)]/50 focus:ring-[var(--gold)]/20 transition-all duration-300";
const labelClasses = "text-xs font-black uppercase tracking-widest text-[var(--gold)] mb-2 block";

export default function ContactSection() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section className="py-24 bg-transparent relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <AnimatedSection className="mb-20">
                    <SectionHeader
                        label="Contact"
                        title="Get In Touch"
                        subtitle="Join our community. We're here to make every visit exceptional."
                        light
                    />
                </AnimatedSection>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <AnimatedSection direction="left" className="space-y-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {contactInfo.map(({ icon: Icon, title, lines }) => (
                                <Card key={title} className="border-0 glass-card p-6 border-white/5 hover:border-white/20 transition-all duration-500 group">
                                    <CardContent className="p-0 flex flex-col gap-4">
                                        <div className="w-12 h-12 rounded-full glass-morphism flex items-center justify-center border-white/10 group-hover:border-[var(--gold)]/50 transition-colors">
                                            <Icon className="w-5 h-5 text-[var(--gold)]" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-white mb-2 tracking-tight">
                                                {title}
                                            </p>
                                            {lines.map((line) => (
                                                <p key={line} className="text-sm text-white/50 leading-relaxed font-medium">
                                                    {line}
                                                </p>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Social & Map */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="glass-card p-8 rounded-3xl border-white/5">
                                <p className="text-xs font-black uppercase tracking-widest text-[var(--gold)] mb-6">
                                    Follow Our Journey
                                </p>
                                <div className="flex gap-4">
                                    {socials.map(({ icon: Icon, label, href }) => (
                                        <a
                                            key={label}
                                            href={href}
                                            aria-label={label}
                                            className="w-10 h-10 rounded-full glass-morphism border-white/10 flex items-center justify-center hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all"
                                        >
                                            <Icon className="w-4 h-4" />
                                        </a>
                                    ))}
                                </div>
                            </div>

                            <div className="glass-card rounded-3xl border-white/5 overflow-hidden min-h-[160px] relative group">
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                                <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
                                    <MapPin className="w-8 h-8 text-[var(--gold)] mb-2" />
                                    <p className="text-sm font-bold text-white">Find Us in Dhaka</p>
                                    <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">Gourmet Street 123</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Contact Form */}
                    <AnimatedSection direction="right">
                        <Card className="border-0 glass-card p-2 sm:p-4 rounded-[2.5rem] h-full">
                            <CardContent className="p-6 sm:p-10 h-full">
                                {submitted ? (
                                    <div className="flex flex-col items-center justify-center h-full text-center py-12">
                                        <div className="w-20 h-20 rounded-full glass-morphism flex items-center justify-center mb-8 border-[var(--gold)]/30">
                                            <CheckCircle2 className="w-10 h-10 text-[var(--gold)]" />
                                        </div>
                                        <h3 className="font-display text-4xl font-black text-white mb-4 tracking-tight">
                                            Message Sent
                                        </h3>
                                        <p className="text-white/70 mb-10 leading-relaxed max-w-sm">
                                            We've received your inquiry. A member of our team will be in touch with you shortly.
                                        </p>
                                        <Button
                                            className="w-full bg-[var(--gold)] text-[var(--warm-black)] hover:bg-[var(--gold-light)] font-black uppercase tracking-tighter py-6 rounded-xl"
                                            onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                                        >
                                            Send Another
                                        </Button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-8 flex flex-col h-full">
                                        <div className="space-y-2">
                                            <label className={labelClasses}>Your Name</label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                                                <Input
                                                    name="name"
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    placeholder="John Doe"
                                                    className={cn(inputClasses, "pl-12 py-6 rounded-xl")}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className={labelClasses}>Email Address</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                                                <Input
                                                    name="email"
                                                    type="email"
                                                    value={form.email}
                                                    onChange={handleChange}
                                                    placeholder="john@example.com"
                                                    className={cn(inputClasses, "pl-12 py-6 rounded-xl")}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2 flex-1">
                                            <label className={labelClasses}>Message</label>
                                            <Textarea
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                placeholder="Experience, feedback, or inquiries..."
                                                rows={6}
                                                className={cn(inputClasses, "rounded-xl py-4 resize-none h-full min-h-[150px]")}
                                                required
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            className="w-full bg-[var(--gold)] text-[var(--warm-black)] hover:bg-[var(--gold-light)] font-black uppercase tracking-tighter py-8 text-lg rounded-2xl shadow-[0_10px_30px_-10px_rgba(var(--gold-rgb),0.3)] mt-4"
                                        >
                                            Send message
                                        </Button>
                                    </form>
                                )}
                            </CardContent>
                        </Card>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
