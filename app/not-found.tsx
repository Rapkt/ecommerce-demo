import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
    return (
        <main className="mx-auto flex max-w-xl flex-col items-center justify-center gap-4 px-4 py-20 text-center">
            <h2 className="text-2xl font-semibold">Page not found</h2>
            <p className="text-sm text-muted-foreground">
                The product or page you are looking for does not exist.
            </p>
            <Link href="/products" className={buttonVariants({ variant: "outline" })}>
                Back to products
            </Link>
        </main>
    );
}