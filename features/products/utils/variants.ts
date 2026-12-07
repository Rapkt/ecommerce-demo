import type { Product, ProductVariant } from "../types";

interface VariantTemplate {
    suffix: string;
    label: string;
    priceMultiplier: number;
    stockRatio: number;
    badge?: string;
}

function getTemplatesForCategory(category: string): VariantTemplate[] {
    const lower = category.toLowerCase();

    if (
        lower.includes("phone") ||
        lower.includes("laptop") ||
        lower.includes("tablet")
    ) {
        return [
            { suffix: "128", label: "128 GB", priceMultiplier: 1, stockRatio: 1 },
            {
                suffix: "256",
                label: "256 GB",
                priceMultiplier: 1.15,
                stockRatio: 0.6,
                badge: "Popular",
            },
            { suffix: "512", label: "512 GB", priceMultiplier: 1.35, stockRatio: 0.25 },
        ];
    }

    if (
        lower.includes("shirt") ||
        lower.includes("dress") ||
        lower.includes("shoe") ||
        lower.includes("top")
    ) {
        return [
            { suffix: "S", label: "Small", priceMultiplier: 1, stockRatio: 0.8 },
            {
                suffix: "M",
                label: "Medium",
                priceMultiplier: 1,
                stockRatio: 1,
                badge: "Popular",
            },
            { suffix: "L", label: "Large", priceMultiplier: 1, stockRatio: 0.5 },
            { suffix: "XL", label: "X-Large", priceMultiplier: 1.05, stockRatio: 0 },
        ];
    }

    return [
        { suffix: "STD", label: "Standard", priceMultiplier: 1, stockRatio: 1 },
        {
            suffix: "DLX",
            label: "Deluxe Pack",
            priceMultiplier: 1.2,
            stockRatio: 0.5,
            badge: "Best Value",
        },
        { suffix: "PRO", label: "Pro Bundle", priceMultiplier: 1.45, stockRatio: 0.2 },
    ];
}

export function getProductVariants(product: Product): ProductVariant[] {
    const templates = getTemplatesForCategory(product.category);

    return templates.map((tpl) => {
        const calculatedStock =
            tpl.stockRatio === 0
                ? 0
                : Math.max(0, Math.round(product.stock * tpl.stockRatio));

        return {
            id: `${product.id}-${tpl.suffix}`,
            label: tpl.label,
            sku: `${product.sku}-${tpl.suffix}`,
            price: Number((product.price * tpl.priceMultiplier).toFixed(2)),
            stock: calculatedStock,
            badge: tpl.badge,
        };
    });
}