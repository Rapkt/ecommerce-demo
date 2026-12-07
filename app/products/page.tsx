import {
    DEFAULT_PAGE_SIZE,
    getCategories,
    getProducts,
} from "@/features/products/api";
import { parseProductSearchParams } from "@/features/products/utils/search-params";
import { ProductFilters } from "@/features/products/components/product-filters";
import { ProductGrid } from "@/features/products/components/product-grid";
import { ProductPagination } from "@/features/products/components/product-pagination";

export default async function ProductsPage({
                                               searchParams,
                                           }: PageProps<"/products">) {
    const rawParams = await searchParams;
    const query = parseProductSearchParams(rawParams);

    const [productsData, categories] = await Promise.all([
        getProducts(query),
        getCategories(),
    ]);

    return (
        <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8">
            <header>
                <h1 className="text-3xl font-bold tracking-tight">Products</h1>
                <p className="text-sm text-muted-foreground">
                    Browse and filter our catalog. Share or bookmark any URL to keep your view.
                </p>
            </header>

            <ProductFilters
                key={query.q ?? "empty"}
                categories={categories}
                currentQuery={query} />

            <ProductGrid products={productsData.products} queryText={query.q} />

            <ProductPagination
                currentQuery={query}
                totalItems={productsData.total}
                pageSize={DEFAULT_PAGE_SIZE}
            />
        </main>
    );
}