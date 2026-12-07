import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CartView } from "@/features/cart/components/cart-view";

export default function CartPage() {
    return (
        <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Your Cart</h1>
                    <p className="text-sm text-muted-foreground">
                        Quantity changes apply optimistically and sync with the cart API.
                    </p>
                </div>
                <Link
                    href="/products"
                    className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                    ← Continue shopping
                </Link>
            </div>

            <CartView />
        </main>
    );
}