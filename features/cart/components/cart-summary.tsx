import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button,buttonVariants } from "@/components/ui/button";
import type { Cart } from "../types";
import Link from "next/link";
import {cn} from "@/lib/utils"
interface CartSummaryProps {
    cart: Cart;
    isSyncing: boolean;
}

export function CartSummary({ cart, isSyncing }: CartSummaryProps) {
    const savings = Math.max(0, cart.total - cart.discountedTotal);

    return (
        <Card className="h-fit">
            <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
          <span className="text-muted-foreground">
            Items ({cart.totalQuantity})
          </span>
                    <span>${cart.total.toFixed(2)}</span>
                </div>

                {savings > 0 && (
                    <div className="flex justify-between text-emerald-600">
                        <span>Discount savings</span>
                        <span>-${savings.toFixed(2)}</span>
                    </div>
                )}

                <div className="flex justify-between border-t pt-3 text-base font-semibold">
                    <span>Total</span>
                    <span>${cart.discountedTotal.toFixed(2)}</span>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
                {isSyncing ? (
                    <Button type="button" className="w-full" disabled>
                        Syncing cart...
                    </Button>
                ):(
                    <Link href="/checkout" className={cn(buttonVariants(),"w-full")}>
                        Procced to checkout
                    </Link>
                )}
            </CardFooter>
        </Card>
    );
}