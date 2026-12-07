import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProductsEmpty({ queryText }: { queryText?: string }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center">
            <h2 className="text-lg font-semibold">No products found</h2>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
                {queryText
                    ? `We couldn't find any products matching "${queryText}".`
                    : "No products match the selected filters."}
            </p>
            <Link
                href="/products"
                className={cn(buttonVariants({ variant: "outline" }), "mt-4")}
            >
                Clear all filters
            </Link>
        </div>
    );
}