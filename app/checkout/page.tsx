import React from 'react'
import {CheckoutFlow } from "@/features/checkout/components/checkout-flow";

export default function CheckoutPage() {
    return (
        <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
                <p className="text-sm text-muted-foreground">
                    Complete your shipping, delivery, and payment details.
                </p>
            </div>
            <CheckoutFlow />
        </main>
        );
}
