"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProductVariant } from "../types";

interface VariantSelectorProps {
    variants: ProductVariant[];
    selectedId: string;
    onSelect: (variant: ProductVariant) => void;
}

export function VariantSelector({
                                    variants,
                                    selectedId,
                                    onSelect,
                                }: VariantSelectorProps) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Select option</span>
                <span className="text-xs text-muted-foreground">
          {variants.find((v) => v.id === selectedId)?.label}
        </span>
            </div>

            <div
                role="radiogroup"
                aria-label="Product variants"
                className="grid grid-cols-2 gap-2 sm:grid-cols-3"
            >
                {variants.map((variant) => {
                    const isSelected = variant.id === selectedId;
                    const isOutOfStock = variant.stock === 0;

                    return (
                        <button
                            key={variant.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            disabled={isOutOfStock}
                            onClick={() => onSelect(variant)}
                            className={cn(
                                "flex flex-col items-start rounded-md border p-3 text-left transition",
                                isSelected
                                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                                    : "hover:border-foreground/40",
                                isOutOfStock && "cursor-not-allowed opacity-50"
                            )}
                        >
                            <div className="flex w-full items-center justify-between gap-1">
                                <span className="text-sm font-medium">{variant.label}</span>
                                {variant.badge && !isOutOfStock && (
                                    <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
                                        {variant.badge}
                                    </Badge>
                                )}
                            </div>
                            <span className="mt-1 text-xs text-muted-foreground">
                {isOutOfStock ? "Out of stock" : `$${variant.price.toFixed(2)}`}
              </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}