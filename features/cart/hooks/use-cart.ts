"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    DEFAULT_CART_ID,
    deleteCart,
    getCart,
    updateCart,
} from "../api";
import type { Cart, CartProduct } from "../types";

export const cartKeys = {
    all: ["cart"] as const,
    detail: (cartId: number) => [...cartKeys.all, cartId] as const,
};

function roundMoney(value: number): number {
    return Number(value.toFixed(2));
}

function recalculateCart(cart: Cart, products: CartProduct[]): Cart {
    const normalizedProducts = products.map((item) => {
        const total = roundMoney(item.price * item.quantity);
        const discountedTotal = roundMoney(
            total * (1 - item.discountPercentage / 100)
        );
        return { ...item, total, discountedTotal };
    });

    const total = roundMoney(
        normalizedProducts.reduce((sum, item) => sum + item.total, 0)
    );
    const discountedTotal = roundMoney(
        normalizedProducts.reduce((sum, item) => sum + item.discountedTotal, 0)
    );
    const totalQuantity = normalizedProducts.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    return {
        ...cart,
        products: normalizedProducts,
        total,
        discountedTotal,
        totalProducts: normalizedProducts.length,
        totalQuantity,
    };
}

export interface AddToCartInput {
    id: number;
    title: string;
    price: number;
    discountPercentage: number;
    thumbnail: string;
    quantity: number;
}

export function useCart(cartId: number = DEFAULT_CART_ID) {
    const queryClient = useQueryClient();
    const queryKey = cartKeys.detail(cartId);

    const query = useQuery({
        queryKey,
        queryFn: ({ signal }) => getCart(cartId, signal),
        staleTime: Infinity,
        refetchOnWindowFocus: false,
    });

    const syncMutation = useMutation({


        mutationFn: async (nextCart: Cart): Promise<Cart> => {
            if (nextCart.products.length === 0) {
                await deleteCart(cartId);
                return nextCart;
            }

            return updateCart(
                {
                    merge: false,
                    products: nextCart.products.map((item) => ({
                        id: item.id,
                        quantity: item.quantity,
                    })),
                },
                cartId
            );
        },

        onMutate: async (nextCart) => {
            await queryClient.cancelQueries({ queryKey });

            const previousCart = queryClient.getQueryData<Cart>(queryKey);

            queryClient.setQueryData<Cart>(queryKey, nextCart);

            return { previousCart };
        },

        onError: (_error, _nextCart, context) => {
            if (context?.previousCart) {
                queryClient.setQueryData<Cart>(queryKey, context.previousCart);
            }
        },

        onSuccess: (serverCart, optimisticCart) => {
            if (optimisticCart.products.length === 0) {
                queryClient.setQueryData<Cart>(queryKey, optimisticCart);
                return;
            }
            queryClient.setQueryData<Cart>(queryKey, serverCart);
        },
    });

    function updateQuantity(productId: number, nextQuantity: number) {
        const current = queryClient.getQueryData<Cart>(queryKey);
        if (!current) return;

        const nextProducts =
            nextQuantity <= 0
                ? current.products.filter((item) => item.id !== productId)
                : current.products.map((item) =>
                    item.id === productId ? { ...item, quantity: nextQuantity } : item
                );

        syncMutation.mutate(recalculateCart(current, nextProducts));
    }

    function removeItem(productId: number) {
        updateQuantity(productId, 0);
    }

    function addItem(input: AddToCartInput) {
        const current = queryClient.getQueryData<Cart>(queryKey);

        const baseCart: Cart = current ?? {
            id: cartId,
            userId: 1,
            products: [],
            total: 0,
            discountedTotal: 0,
            totalProducts: 0,
            totalQuantity: 0,
        };

        const existing = baseCart.products.find((item) => item.id === input.id);
        const nextProducts = existing
            ? baseCart.products.map((item) =>
                item.id === input.id
                    ? { ...item, quantity: item.quantity + input.quantity }
                    : item
            )
            : [
                ...baseCart.products,
                {
                    id: input.id,
                    title: input.title,
                    price: input.price,
                    quantity: input.quantity,
                    total: 0,
                    discountPercentage: input.discountPercentage,
                    discountedTotal: 0,
                    thumbnail: input.thumbnail,
                },
            ];

        syncMutation.mutate(recalculateCart(baseCart, nextProducts));
    }

    return {
        cart: query.data,
        isLoading: query.isPending,
        isError: query.isError,
        error: query.error,
        refetch: query.refetch,
        isMutating: syncMutation.isPending,
        mutationError: syncMutation.error,
        clearMutationError: syncMutation.reset,
        addItem,
        updateQuantity,
        removeItem,
    };
}