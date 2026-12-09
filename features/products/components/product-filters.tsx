"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type {
    Category,
    ProductQueryParams,
    ProductSortField,
    SortOrder,
} from "../types";
import { buildProductsUrl } from "../utils/search-params";

interface ProductFiltersProps {
    categories: Category[];
    currentQuery: ProductQueryParams;
}

export function ProductFilters({
                                   categories,
                                   currentQuery,
                               }: ProductFiltersProps) {
    const router = useRouter();
    const [searchInput, setSearchInput] = useState(currentQuery.q ?? "");

    const sortValue = currentQuery.sortBy
        ? `${currentQuery.sortBy}-${currentQuery.order ?? "asc"}`
        : "default";

    function applyQuery(updates: Partial<ProductQueryParams>) {
        router.push(buildProductsUrl(currentQuery, { ...updates, page: 1 }));
    }

    function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        applyQuery({ q: searchInput.trim() || undefined, category: undefined });
    }

    function handleCategoryChange(value: string|null) {
        if(!value) return;
        setSearchInput("");
        applyQuery({
            category: value === "all" ? undefined : value,
            q: undefined,
        });
    }

    function handleSortChange(value: string|null) {
        if(!value) return;
        if (value === "default") {
            applyQuery({ sortBy: undefined, order: undefined });
            return;
        }
        const [sortBy, order] = value.split("-") as [ProductSortField, SortOrder];
        applyQuery({ sortBy, order });
    }

    const hasActiveFilters = Boolean(
        currentQuery.q || currentQuery.category || currentQuery.sortBy
    );

    return (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
                <Input
                    type="search"
                    placeholder="Search products..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="max-w-sm"
                />
                <Button type="submit" variant="secondary">
                    Search
                </Button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
                <Select
                    value={currentQuery.category ?? "all"}
                    onValueChange={handleCategoryChange}

                >
                    <SelectTrigger className="w-[180px]"
                    aria-label="Filter by category">
                        <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All categories</SelectItem>
                        {categories.map((cat) => (
                            <SelectItem key={cat.slug} value={cat.slug}>
                                {cat.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={sortValue} onValueChange={handleSortChange}>
                    <SelectTrigger className="w-[180px]"
                    aria-label="Sort products">
                        <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="default">Featured</SelectItem>
                        <SelectItem value="price-asc">Price: Low to High</SelectItem>
                        <SelectItem value="price-desc">Price: High to Low</SelectItem>
                        <SelectItem value="rating-desc">Rating: High to Low</SelectItem>
                        <SelectItem value="title-asc">Name: A to Z</SelectItem>
                    </SelectContent>
                </Select>

                {hasActiveFilters && (
                    <Button
                        variant="ghost"
                        onClick={() => {
                            setSearchInput("");
                            router.push("/products");
                        }}
                    >
                        Reset
                    </Button>
                )}
            </div>
        </div>
    );
}