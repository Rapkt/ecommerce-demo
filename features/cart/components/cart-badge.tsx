"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useCart } from "../hooks/use-cart";

export function CartBadge() {
    const { cart, isLoading } = useCart();
    const count = cart?.totalQuantity ?? 0;

    return (
        <Link
            href="/cart"
            className={buttonVariants({ variant: "outline", size: "sm" })}
        >
            <span>Cart</span>
            {!isLoading && (
                <Badge variant="secondary" className="ml-2 px-1.5 py-0 text-xs">
                    {count}
                </Badge>
            )}
        </Link>
    );
}