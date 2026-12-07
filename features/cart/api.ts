import { apiClient } from "@/lib/api-client";
import type { Cart, CartProduct, UpdateCartPayload } from "./types";

export const DEFAULT_CART_ID = 1;

type RawCartProduct = Omit<CartProduct, "discountedTotal"> & {
    discountedTotal?: number;
    discountedPrice?: number;
};

type RawCart = Omit<Cart, "products"> & {
    products: RawCartProduct[];
};

function normalizeCart(raw: RawCart): Cart {
    return {
        ...raw,
        products: raw.products.map((item) => ({
            id: item.id,
            title: item.title,
            price: item.price,
            quantity: item.quantity,
            total: item.total,
            discountPercentage: item.discountPercentage,
            discountedTotal: item.discountedTotal ?? item.discountedPrice ?? item.total,
            thumbnail: item.thumbnail,
        })),
    };
}

export async function getCart(
    cartId: number = DEFAULT_CART_ID,
    signal?: AbortSignal
): Promise<Cart> {
    const raw = await apiClient.get<RawCart>(`/carts/${cartId}`, { signal });
    return normalizeCart(raw);
}

export async function updateCart(
    payload: UpdateCartPayload,
    cartId: number = DEFAULT_CART_ID
): Promise<Cart> {
    const raw = await apiClient.put<RawCart>(`/carts/${cartId}`, payload);
    return normalizeCart(raw);
}

export async function deleteCart(
    cartId: number = DEFAULT_CART_ID
): Promise<void> {
    await apiClient.delete(`/carts/${cartId}`);
}