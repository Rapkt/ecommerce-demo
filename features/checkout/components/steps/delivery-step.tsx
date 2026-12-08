"use client";

import{useFormContext,useWatch} from "react-hook-form";
import {cn} from "@/lib/utils"
import type {CheckoutFormValues} from "@/features/checkout/schemas/checkout-schema";

const DELIVERY_OPTOINS = [
    {
        value:"standard",
        title: "Standard delivery",
        eta:"3-5 business days",
        priceLabel:"Free",
    },
    {
        value:"express",
        title: "Express delivery",
        eta:"1-2 business days",
        priceLabel:"$12.00",
    },
] as const;

export function DeliverStep(){
    const {
        register,
        control,
        formState:{errors},
    } = useFormContext<CheckoutFormValues>();

    const selected = useWatch({
        control,
        name:"deliveryMethod",
    });

    const errorMessage = errors.deliveryMethod?.message;

    return(
        <fieldset
        className="space-y-4"
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={errorMessage ? "delivery-method-error":undefined}
        >

            <legend className="text-lg font-semibold">Choose a Delivery Method</legend>

            <div className="grid grid-cols-1 gap-3">
                {DELIVERY_OPTOINS.map((option) => {
                    const isSelected = selected === option.value;
                    return(
                        <label
                            key={option.value}
                            className={cn(
                                "flex cursor-pointer items-start justify-between" +
                                " gap-4 rounded-lg border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2",
                                isSelected
                                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                                    : "hover:border-foreground/40"
                            )}
                        >
                            <div className="flex items-start gap-3">
                                <input
                                    type="radio"
                                    value={option.value}
                                    className="mt-1 h-4 w-4 accent-primary"
                                    {...register("deliveryMethod")}
                                />
                                <div>
                  <span className="block text-sm font-medium">
                    {option.title}
                  </span>
                                    <span className="block text-xs text-muted-foreground">
                    {option.eta}
                  </span>
                                </div>
                            </div>
                            <span className="text-sm font-semibold">{option.priceLabel}</span>
                        </label>
                    );
                })}
            </div>

            {errorMessage && (
                <p
                    id="delivery-method-error"
                    role="alert"
                    className="text-xs font-medium text-destructive"
                >
                    {errorMessage}

                </p>
            )}
        </fieldset>
    );
}