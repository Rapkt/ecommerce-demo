"use client";

import{ useMutation, useQueryClient} from "@tanstack/react-query";
import { cartKeys } from "@/features/cart/hooks/use-cart";
import type {Cart} from "@/features/cart/types";
import {
    createOrder,
    type CreateOrderPayload,
    type CreateOrderResponse,
} from "@/features/checkout/api/checkout-api";

export function useCreateOrder(){
    const queryClient = useQueryClient();

    return useMutation<CreateOrderResponse,Error,CreateOrderPayload>({
        mutationFn:createOrder,
        networkMode:"always",
        onSuccess:(_response,payload) => {
            const queryKey = cartKeys.detail(payload.cartId);
            const existing = queryClient.getQueryData<Cart>(queryKey);

            queryClient.setQueryData<Cart>(queryKey, {
                id:payload.cartId,
                userId:existing?.userId ?? 1,
                products:[],
                total:0,
                discountedTotal:0,
                totalProducts:0,
                totalQuantity:0,
            });
        },
    });
}