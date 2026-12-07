"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "../hooks/use-cart";
import { CartEmpty } from "./cart-empty";
import { CartItemRow } from "./cart-items-row";
import { CartSummary } from "./cart-summary";

export function CartView() {
    const {
        cart,
        isLoading,
        isError,
        error,
        refetch,
        isMutating,
        mutationError,
        clearMutationError,
        updateQuantity,
        removeItem,
    } = useCart();

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <Skeleton key={i} className="h-28 w-full rounded-lg" />
                    ))}
                </div>
                <Skeleton className="h-60 w-full rounded-lg" />
            </div>
        );
    }

    if (isError || !cart) {
        return (
            <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-destructive/40 bg-destructive/5 py-14 text-center">
                <h2 className="text-lg font-semibold">Could not load your cart</h2>
                <p className="max-w-md text-sm text-muted-foreground">
                    {error instanceof Error
                        ? error.message
                        : "Something went wrong while contacting the cart API."}
                </p>
                <Button variant="outline" onClick={() => refetch()}>
                    Try again
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {mutationError && (
                <div
                    role="alert"
                    className="flex items-center justify-between rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                >
          <span>
            Update failed ({mutationError.message}). Your cart was rolled back.
          </span>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={clearMutationError}
                    >
                        Dismiss
                    </Button>
                </div>
            )}

            {cart.products.length === 0 ? (
                <CartEmpty />
            ) : (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div className="space-y-3 lg:col-span-2">
                        {cart.products.map((item) => (
                            <CartItemRow
                                key={item.id}
                                item={item}
                                onUpdateQuantity={updateQuantity}
                                onRemove={removeItem}
                            />
                        ))}
                    </div>
                    <CartSummary cart={cart} isSyncing={isMutating} />
                </div>
            )}
        </div>
    );
}