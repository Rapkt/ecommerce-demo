"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
    title: string;
    images: string[];
    thumbnail: string;
}

export function ProductGallery({
                                   title,
                                   images,
                                   thumbnail,
                               }: ProductGalleryProps) {
    const galleryImages = images.length > 0 ? images : [thumbnail];
    const [selectedImage, setSelectedImage] = useState(galleryImages[0]);

    return (
        <div className="flex flex-col gap-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border bg-muted/30">
                <Image
                    src={selectedImage}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-6"
                    preload
                />
            </div>

            {galleryImages.length > 1 && (
                <div className="flex p-2 gap-2 overflow-x-auto pb-1">
                    {galleryImages.map((src, index) => {
                        const isSelected = src === selectedImage;
                        return (
                            <button
                                key={`${src}-${index}`}
                                type="button"
                                onClick={() => setSelectedImage(src)}
                                aria-label={`View image ${index + 1}`}
                                aria-pressed={isSelected}
                                className={cn(
                                    "relative h-20 w-20 shrink-0 overflow-hidden rounded-md border bg-muted/30 transition",
                                    isSelected
                                        ? "ring-2 ring-primary ring-offset-2"
                                        : "opacity-70 hover:opacity-100"
                                )}
                            >
                                <Image
                                    src={src}
                                    alt={`${title} thumbnail ${index + 1}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-contain p-1.5"
                                    preload
                                />
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}