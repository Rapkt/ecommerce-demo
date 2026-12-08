"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product, ProductVariant } from "../types";
import { VariantSelector } from "./variant-selector";
import {useCart} from "@/features/cart/hooks/use-cart";

interface ProductPurchasePanelProps {
    product: Product;
    variants: ProductVariant[];
}

export function ProductPurchasePanel({
                                         product,
                                         variants,
                                     }: ProductPurchasePanelProps) {
    const defaultVariant =
        variants.find((v) => v.stock > 0) ?? variants[0];

    const [selectedVariant, setSelectedVariant] =
        useState<ProductVariant>(defaultVariant);
    const [quantity, setQuantity] = useState(1);
    const [addedFeedback, setAddedFeedback] = useState(false);

    const isOutOfStock = selectedVariant.stock === 0;
    const maxQty = Math.max(1, selectedVariant.stock);

    function handleVariantSelect(variant: ProductVariant) {
        setSelectedVariant(variant);
        setQuantity((prev) => Math.min(prev, Math.max(1, variant.stock)));
        setAddedFeedback(false);
    }


    const {addItem} = useCart();
    function handleAddToCart() {
        addItem({
            id: product.id,
            title: product.title,
            price: selectedVariant.price,
            discountPercentage: product.discountPercentage,
            thumbnail: product.thumbnail,
            quantity,
        });
        setAddedFeedback(true);
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="capitalize">
                        {product.category}
                    </Badge>
                    {product.brand && (
                        <span className="text-sm text-muted-foreground">
              {product.brand}
            </span>
                    )}
                </div>

                <h1 className="text-3xl font-bold tracking-tight">{product.title}</h1>

                <div className="flex items-baseline gap-3 pt-1">
          <span className="text-2xl font-semibold">
            ${selectedVariant.price.toFixed(2)}
          </span>
                    {product.discountPercentage > 0 && (
                        <Badge variant="outline">
                            {Math.round(product.discountPercentage)}% off
                        </Badge>
                    )}
                </div>

                <p className="text-xs text-muted-foreground">
                    SKU: {selectedVariant.sku} ·{" "}
                    {isOutOfStock
                        ? "Out of stock"
                        : `${selectedVariant.stock} available`}
                </p>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
                {product.description}
            </p>

            <VariantSelector
                variants={variants}
                selectedId={selectedVariant.id}
                onSelect={handleVariantSelect}
            />

            <div className="flex items-center gap-3">
                <div className="flex items-center rounded-md border">
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={isOutOfStock || quantity <= 1}
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                    >
                        -
                    </Button>
                    <span className="w-10 text-center text-sm font-medium">
            {quantity}
          </span>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={isOutOfStock || quantity >= maxQty}
                        onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                        aria-label="Increase quantity"
                    >
                        +
                    </Button>
                </div>

                <Button
                    type="button"
                    className="flex-1"
                    disabled={isOutOfStock}
                    onClick={handleAddToCart}
                >
                    {isOutOfStock
                        ? "Out of stock"
                        : addedFeedback
                            ? "Added to cart"
                            : `Add to cart — $${(selectedVariant.price * quantity).toFixed(2)}`}
                </Button>
            </div>

            <dl className="grid grid-cols-2 gap-3 rounded-lg border bg-muted/20 p-4 text-lg ">
                <div>
                    <dt className="text-muted-foreground">Shipping</dt>
                    <dd className="mt-0.5 font-medium ">{product.shippingInformation}</dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Warranty</dt>
                    <dd className="mt-0.5 font-medium">{product.warrantyInformation}</dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Returns</dt>
                    <dd className="mt-0.5 font-medium">{product.returnPolicy}</dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Rating</dt>
                    <dd className="mt-0.5 font-medium">{product.rating.toFixed(1)} / 5</dd>
                </div>
            </dl>
        </div>
    );
}