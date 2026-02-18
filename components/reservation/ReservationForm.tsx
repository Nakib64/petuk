"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, CalendarDays, Clock, Users, Phone, Mail, User } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/utils";

const timeSlots = [
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM",
];

const inputClasses = "bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[var(--gold)]/50 focus:ring-[var(--gold)]/20 transition-all duration-300";
const labelClasses = "text-xs font-black uppercase tracking-widest text-[var(--gold)] mb-2 block";

export default function ReservationForm() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        name: "", email: "", phone: "", date: "", time: "", guests: "2", notes: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="py-24 flex items-center justify-center bg-transparent">
                <AnimatedSection className="text-center max-w-md mx-auto px-4">
                    <div className="glass-card p-12 rounded-[2rem] border-white/20">
                        <div className="w-20 h-20 rounded-full glass-morphism flex items-center justify-center mx-auto mb-8 border-[var(--gold)]/30">
                            <CheckCircle2 className="w-10 h-10 text-[var(--gold)]" />
                        </div>
                        <h2 className="font-display text-4xl font-black text-white mb-4 tracking-tight">
                            Table Reserved
                        </h2>
                        <p className="text-white/70 mb-8 leading-relaxed">
                            Thank you, <span className="text-white font-bold">{form.name}</span>. We've reserved a spot for <span className="text-[var(--gold)] font-bold">{form.guests} guests</span> on {form.date}.
                        </p>
                        <Button
                            className="w-full bg-[var(--gold)] text-[var(--warm-black)] hover:bg-[var(--gold-light)] font-black uppercase tracking-tighter py-6 rounded-xl transition-transform active:scale-95"
                            onClick={() => setSubmitted(false)}
                        >
                            Done
                        </Button>
                    </div>
                </AnimatedSection>
            </div>
        );
    }

    return (
        <section className="py-24 bg-transparent relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
                    {/* Info Panel */}
                    <AnimatedSection direction="left" className="lg:col-span-2 space-y-10">
                        <SectionHeader
                            label="Reservation"
                            title="Book Your Table"
                            subtitle="Experience the art of fine dining. Secure your placement for an unforgettable evening."
                            align="left"
                            light
                        />
                        <div className="space-y-6 pt-2">
                            {[
                                { icon: CalendarDays, text: "Open 7 Days a Week" },
                                { icon: Clock, text: "11:00 AM – 11:30 PM" },
                                { icon: Users, text: "Private Dining Available" },
                                { icon: Phone, text: "+880 1700-000000" },
                                { icon: Mail, text: "reservations@petuk.com" },
                            ].map(({ icon: Icon, text }) => (
                                <div key={text} className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-full glass-morphism flex items-center justify-center shrink-0 border-white/10 group-hover:border-[var(--gold)]/50 transition-colors">
                                        <Icon className="w-4 h-4 text-[var(--gold)]" />
                                    </div>
                                    <span className="text-white/60 text-sm font-medium tracking-wide group-hover:text-white transition-colors">{text}</span>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Form */}
                    <AnimatedSection direction="right" className="lg:col-span-3">
                        <Card className="border-0 glass-card p-2 sm:p-4 rounded-[2.5rem]">
                            <CardContent className="p-6 sm:p-10">
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className={labelClasses}>Full Name</label>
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
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className={labelClasses}>Phone</label>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                                                <Input
                                                    name="phone"
                                                    type="tel"
                                                    value={form.phone}
                                                    onChange={handleChange}
                                                    placeholder="+880 1700..."
                                                    className={cn(inputClasses, "pl-12 py-6 rounded-xl")}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className={labelClasses}>Guests</label>
                                            <div className="relative">
                                                <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                                                <select
                                                    name="guests"
                                                    value={form.guests}
                                                    onChange={handleChange}
                                                    className={cn(inputClasses, "w-full pl-12 pr-4 py-3 rounded-xl appearance-none text-sm")}
                                                    required
                                                >
                                                    {[1, 2, 3, 4, 5, 6, 8, 10, 15, 20].map((n) => (
                                                        <option key={n} value={n} className="bg-[var(--warm-black)] text-white">
                                                            {n} {n === 1 ? "Guest" : "Guests"}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className={labelClasses}>Preferred Date</label>
                                            <div className="relative">
                                                <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                                                <Input
                                                    name="date"
                                                    type="date"
                                                    value={form.date}
                                                    onChange={handleChange}
                                                    className={cn(inputClasses, "pl-12 py-6 rounded-xl [color-scheme:dark]")}
                                                    min={new Date().toISOString().split("T")[0]}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className={labelClasses}>Preferred Time</label>
                                            <div className="relative">
                                                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                                                <select
                                                    name="time"
                                                    value={form.time}
                                                    onChange={handleChange}
                                                    className={cn(inputClasses, "w-full pl-12 pr-4 py-3 rounded-xl appearance-none text-sm")}
                                                    required
                                                >
                                                    <option value="" className="bg-[var(--warm-black)]">Select Time</option>
                                                    {timeSlots.map((t) => (
                                                        <option key={t} value={t} className="bg-[var(--warm-black)]">
                                                            {t}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className={labelClasses}>Special Requests</label>
                                        <Textarea
                                            name="notes"
                                            value={form.notes}
                                            onChange={handleChange}
                                            placeholder="Seat by the window, dietary needs..."
                                            rows={2}
                                            className={cn(inputClasses, "rounded-xl py-4 resize-none")}
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full bg-[var(--gold)] text-[var(--warm-black)] hover:bg-[var(--gold-light)] font-black uppercase tracking-tighter py-8 text-lg rounded-2xl shadow-[0_10px_30px_-10px_rgba(var(--gold-rgb),0.3)] transition-all active:scale-[0.98]"
                                    >
                                        Confirm Reservation
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
