import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CartEmpty() {
    return (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center">
            <h2 className="text-lg font-semibold">Your cart is empty</h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Looks like you haven&apos;t added anything yet. Browse the catalog to
                find something you like.
            </p>
            <Link href="/products" className={cn(buttonVariants(), "mt-4")}>
                Browse products
            </Link>
        </div>
    );
}