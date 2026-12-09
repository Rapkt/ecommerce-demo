import type { Product } from "../types";
import { ProductCard } from "./product-card";
import { ProductsEmpty } from "./products-empty";

interface ProductGridProps {
    products: Product[];
    queryText?: string;
}

export function ProductGrid({ products, queryText }: ProductGridProps) {
    if (products.length === 0) {
        return <ProductsEmpty queryText={queryText} />;
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product,index) => (
                <ProductCard key={product.id}
                             product={product}
                             isPriority={index === 0}
                             isAboveFold={index < 4}
                />
            ))}
        </div>
    );
}