"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { CartProduct } from "../types";

interface CartItemRowProps {
    item: CartProduct;
    onUpdateQuantity: (productId: number, nextQuantity: number) => void;
    onRemove: (productId: number) => void;
}

export function CartItemRow({
                                item,
                                onUpdateQuantity,
                                onRemove,
                            }: CartItemRowProps) {
    return (
        <div className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center">
            <Link
                href={`/products/${item.id}`}
                className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border bg-muted/30"
            >
                <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="80px"
                    className="object-contain p-2"
                    preload
                />
            </Link>

            <div className="flex flex-1 flex-col gap-1">
                <Link
                    href={`/products/${item.id}`}
                    className="font-medium hover:underline"
                >
                    {item.title}
                </Link>
                <p className="text-xs text-muted-foreground">
                    ${item.price.toFixed(2)} each
                    {item.discountPercentage > 0 &&
                        ` · ${Math.round(item.discountPercentage)}% off`}
                </p>
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="flex items-center rounded-md border">
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.title}`}
                    >
                        -
                    </Button>
                    <span className="w-8 text-center text-sm font-medium">
            {item.quantity}
          </span>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.title}`}
                    >
                        +
                    </Button>
                </div>

                <div className="w-24 text-right">
                    <p className="font-semibold">${item.discountedTotal.toFixed(2)}</p>
                    {item.total > item.discountedTotal && (
                        <p className="text-xs text-muted-foreground line-through">
                            ${item.total.toFixed(2)}
                        </p>
                    )}
                </div>

                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemove(item.id)}
                    className="text-destructive hover:text-destructive"
                >
                    Remove
                </Button>
            </div>
        </div>
    );
}