import { cn } from "@/lib/utils";

interface SectionHeaderProps {
    label?: string;
    title: string;
    subtitle?: string;
    align?: "left" | "center" | "right";
    className?: string;
    titleClassName?: string;
    light?: boolean;
}

export default function SectionHeader({
    label,
    title,
    subtitle,
    align = "center",
    className,
    titleClassName,
    light = false,
}: SectionHeaderProps) {
    const alignClass = {
        left: "items-start text-left",
        center: "items-center text-center",
        right: "items-end text-right",
    }[align];

    return (
        <div className={cn("flex flex-col gap-3", alignClass, className)}>
            {label && (
                <span className="text-[var(--gold)] text-xs font-semibold tracking-[0.25em] uppercase">
                    {label}
                </span>
            )}
            <h2
                className={cn(
                    "font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight italic",
                    light ? "text-white" : "text-white/90",
                    titleClassName
                )}
            >
                {title}
            </h2>
            {/* Decorative divider */}
            <div
                className={cn(
                    "flex items-center gap-2",
                    align === "center" && "justify-center",
                    align === "right" && "justify-end"
                )}
            >
                <div className="h-px w-8 bg-[var(--gold)]" />
                <div className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                <div className="h-px w-8 bg-[var(--gold)]" />
            </div>
            {subtitle && (
                <p
                    className={cn(
                        "text-base md:text-lg max-w-2xl leading-relaxed",
                        light ? "text-white/70" : "text-muted-foreground"
                    )}
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}
