"use client";

import Image, { ImageProps } from "next/image";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
    fallbackSrc?: string;
}

export default function SafeImage({
    src,
    alt,
    className,
    fallbackSrc = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=60&w=800&auto=format&fit=crop",
    ...props
}: SafeImageProps) {
    const [imgSrc, setImgSrc] = useState(src);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setImgSrc(src);
        setIsLoading(true);
    }, [src]);

    return (
        <div className={cn(
            "relative overflow-hidden bg-muted/30",
            props.fill && "w-full h-full"
        )}>
            {/* Subtle Shimmer */}
            {isLoading && (
                <div className="absolute inset-0 z-10">
                    <div className="h-full w-full animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent shadow-inner"
                        style={{ backgroundSize: '200% 100%', animation: 'shimmer 2s infinite linear' }} />
                </div>
            )}

            <Image
                {...props}
                src={imgSrc}
                alt={alt}
                className={cn(
                    "duration-1000 ease-out transition-all",
                    isLoading ? "scale-105 blur-md grayscale brightness-90" : "scale-100 blur-0 grayscale-0 brightness-100",
                    className
                )}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                    setImgSrc(fallbackSrc);
                    setIsLoading(false);
                }}
            />

            <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
        </div>
    );
}
