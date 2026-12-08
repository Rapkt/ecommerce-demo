import {apiClient} from "@/lib/api-client";
import {
    addressSchema,
    type AddressValues,
    type CheckoutFormValues
} from "@/features/checkout/schemas/checkout-schema";

export interface CreateOrderPayload {
    cartId:number;
    contact:{
        email:string;
        phone?:string;
    };
    shippingAddress:AddressValues;
    billingAddress:AddressValues;
    deliveryMethod:CheckoutFormValues['deliveryMethod'];
}

export interface CreateOrderResponse {
    orderId:string;
    status:"confirmed";
    createdAt:string;
}

export function buildOrderPayload(
    cartId:number,
    values:CheckoutFormValues
): CreateOrderPayload {
    const billingAddress = values.billingSameAsShipping
        ? values.shippingAddress
        : addressSchema.parse(values.billingAddress);
    return {
        cartId,
        contact: {
             email:values.email ,
            ...(values.phone ? {phone: values.phone} : {}),
        },
        shippingAddress: values.shippingAddress, billingAddress,
        deliveryMethod: values.deliveryMethod,
    };
}

export async function createOrder(
    payload: CreateOrderPayload,
): Promise<CreateOrderResponse> {
    await apiClient.delete(`/carts/${payload.cartId}`);
    const shortCode = crypto.randomUUID().slice(0,8).toUpperCase();

    return{
        orderId:`ORD-${shortCode}`,
        status:"confirmed",
        createdAt:new Date().toISOString(),
    };
}



