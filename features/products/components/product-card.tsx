import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Product } from "../types";

export function ProductCard({product,isPriority,isAboveFold}:{product:Product,isPriority:boolean,isAboveFold:boolean}) {
    return (
        <Link href={`/products/${product.id}`} className="group block h-full">
            <Card className="flex h-full flex-col overflow-hidden transition-shadow group-hover:shadow-md">
                <CardHeader className="relative aspect-square bg-muted/40 p-4">
                    <Image
                        src={product.thumbnail}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-4 transition-transform group-hover:scale-105"
                        preload = {isPriority}
                        fetchPriority={isPriority? "high" : undefined}
                        loading={isAboveFold? "eager" : "lazy"}
                    />
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-2 p-4">
                    <Badge variant="secondary" className="w-fit capitalize">
                        {product.category}
                    </Badge>
                    <h2 className="line-clamp-2 font-medium leading-snug">
                        {product.title}
                    </h2>
                    <p className="mt-auto text-sm text-muted-foreground">
                        Rating: {product.rating.toFixed(1)} / 5
                    </p>
                </CardContent>
                <CardFooter className="flex items-center justify-between border-t p-4">
          <span className="text-lg font-semibold">
            ${product.price.toFixed(2)}
          </span>
                    <span className="text-xs text-muted-foreground">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>
                </CardFooter>
            </Card>
        </Link>
    );
}