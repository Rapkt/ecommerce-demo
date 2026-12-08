import {Suspense} from "react";
import Link from "next/link";
import {buttonVariants} from "@/components/ui/button";
import {Skeleton} from "@/components/ui/skeleton";

interface ConfirmationProps {
    searchParams: Promise<{orderId?:string|string[]}>;
}

async function ConfirmationContent({searchParams}: ConfirmationProps) {
    const params = await searchParams;
    const rawOrderId = params.orderId;
    const orderId = Array.isArray(rawOrderId) ? rawOrderId[0] : rawOrderId;

    if (!orderId) {
        return (
            <section className="flex flex-col items-center
          gap-4 rounded-lg border p-10 text-center ">
                <h1 className="text-2xl font-bold">
                    No recent order found
                </h1>
                <p className="max-w-md text-sm text-muted-foreground ">
                    It looks like you opened this page without an order reference
                </p>
                <Link href={`/products`} className={buttonVariants()}>
                    Browse products
                </Link>
            </section>
        );
    }

    return (
        <section className="flex flex-col items-center gap-4 rounded-lg border p-10 text-center">
            <div
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary"
            >
                ✓
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
                Thank you for your order
            </h1>
            <p className="max-w-md text-sm text-muted-foreground">
                Your order has been received and is being prepared. Keep your order
                number below for your records.
            </p>

            <div className="rounded-md border bg-muted/40 px-4 py-2 text-sm">
                <span className="text-muted-foreground">Order number: </span>
                <span className="font-mono font-semibold">{orderId}</span>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <Link href="/products" className={buttonVariants()}>
                    Continue shopping
                </Link>
                <Link
                    href="/cart"
                    className={buttonVariants({variant: "outline"})}
                >
                    View cart
                </Link>
            </div>
        </section>
    );
}
export default function OrderConfirmationPage({searchParams}: {
    searchParams: Promise<{ orderId?: string | string[] }>;
}) {
    return (
        <main className="mx-auto max-w-2xl px-4 py-12">
            <Suspense fallback={<Skeleton className="h-64 w-full rounded-lg"/>}>
                <ConfirmationContent searchParams={searchParams}/>
            </Suspense>
        </main>
    );
}
