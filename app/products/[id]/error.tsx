"use client";

import { useEffect, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";

export default function ProductDetailError({
                                               error,
                                               reset,
                                           }: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        console.error("Product detail error:", error);
    }, [error]);

    function handleRetry() {
        startTransition(() => {
            router.refresh();
            reset();
        });
    }

    return (
        <main className="mx-auto flex max-w-xl flex-col items-center justify-center gap-4 px-4 py-20 text-center">
            <h2 className="text-2xl font-semibold">Could not load this product</h2>
            <p className="text-sm text-muted-foreground">
                {error.message || "Something went wrong while fetching product details."}
            </p>
            <div className="flex items-center gap-2">
                <Button onClick={handleRetry} disabled={isPending}>
                    {isPending ? "Retrying..." : "Try again"}
                </Button>
                <Link href="/products" className={buttonVariants({ variant: "outline" })}>
                    Back to products
                </Link>
            </div>
        </main>
    );
}