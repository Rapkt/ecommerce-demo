import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import type { ProductQueryParams } from "../types";
import { buildProductsUrl } from "../utils/search-params";

interface ProductPaginationProps {
    currentQuery: ProductQueryParams;
    totalItems: number;
    pageSize: number;
}

export function ProductPagination({
                                      currentQuery,
                                      totalItems,
                                      pageSize,
                                  }: ProductPaginationProps) {
    const currentPage = currentQuery.page ?? 1;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

    if (totalPages <= 1) return null;

    return (
        <nav
            aria-label="Pagination"
            className="flex items-center justify-between border-t pt-6"
        >
            <p className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages} ({totalItems} products)
            </p>
            <div className="flex items-center gap-2">
                {currentPage > 1 ? (
                    <Link
                        href={buildProductsUrl(currentQuery, { page: currentPage - 1 })}
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                        Previous
                    </Link>
                ) : (
                    <Button variant="outline" size="sm" disabled>
                        Previous
                    </Button>
                )}

                {currentPage < totalPages ? (
                    <Link
                        href={buildProductsUrl(currentQuery, { page: currentPage + 1 })}
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                        Next
                    </Link>
                ) : (
                    <Button variant="outline" size="sm" disabled>
                        Next
                    </Button>
                )}
            </div>
        </nav>
    );
}