import Link from "next/link";
import { CartBadge } from "@/features/cart/components/cart-badge";

export function Navbar() {
    return (
        <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
                <div className="flex items-center gap-6">
                    <Link href="/products" className="text-lg font-bold tracking-tight">
                        Storefront
                    </Link>
                    <nav className="flex items-center gap-4 text-sm text-muted-foreground">
                        <Link href="/products" className="hover:text-foreground">
                            Products
                        </Link>
                    </nav>
                </div>

                <CartBadge />
            </div>
        </header>
    );
}