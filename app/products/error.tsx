"use client";

import { useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ProductsError({
                                          error,
                                          reset,
                                      }: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        console.error("Products route error:", error);
    }, [error]);

    function handleRetry() {
        startTransition(() => {
            router.refresh();
            reset();
        });
    }

    return (
        <main className="mx-auto flex max-w-xl flex-col items-center justify-center gap-4 px-4 py-20 text-center">
            <h2 className="text-2xl font-semibold">Could not load products</h2>
            <p className="text-sm text-muted-foreground">
                {error.message || "Something went wrong while contacting the store API."}
            </p>
            <Button onClick={handleRetry} disabled={isPending}>
                {isPending ? "Retrying..." : "Try again"}
            </Button>
        </main>
    );
}