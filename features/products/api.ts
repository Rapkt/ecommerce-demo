import {apiClient,ApiError} from "@/lib/api-client";
import {cache} from "react";
import type{
    Category,
    Product,
    ProductQueryParams,
    ProductsResponse
} from "./types";
import {cacheLife, cacheTag} from "next/cache";

export const DEFAULT_PAGE_SIZE = 12;

export async function getProducts(
    query:ProductQueryParams = {}
): Promise<ProductsResponse> {
    const{
        q,
        category,
        sortBy,
        order = "asc",
        page=1,
        limit = DEFAULT_PAGE_SIZE
    } = query;

    const safePage = Math.max(1,page);
    const skip = (safePage - 1) * limit;

    if(q && q.trim().length > 0){
        return apiClient.get<ProductsResponse>("/products/search",{
            params:{q:q.trim(),sortBy:sortBy ? order : undefined,limit,skip},
            next:{revalidate:60},
        });
    }

    if (category && category.trim().length > 0){
        return apiClient.get<ProductsResponse>(`/products/category/${encodeURIComponent(category)}`,{
            params:{sortBy,order: sortBy ? order : undefined,limit,skip},
            next:{revalidate:60},
        });
    }

    return apiClient.get<ProductsResponse>("/products", {
        params:{sortBy, order: sortBy ? order : undefined,limit,skip},
        next:{revalidate:60},
    });
}

export const getProductById = cache(async (id:string) => {
    try{
        return await apiClient.get<Product>(`/products/${encodeURIComponent(String(id))}`,{
            next:{revalidate:60},
        });
    }
    catch(error){
        if(error instanceof ApiError && error.status === 404){
            return null;
        }
        throw error;
    }
});

export async function getCategories():Promise<Category[]>{
    "use cache";
    cacheLife("hours");
    cacheTag("categories");
    return apiClient.get<Category[]>("/products/categories",{
        next:{revalidate:3600},
    });
}