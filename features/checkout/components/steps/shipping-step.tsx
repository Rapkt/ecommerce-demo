"use client";

import {Controller, useFormContext,useWatch} from "react-hook-form";
import {Input} from "@/components/ui/input";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";

import FormField from "../form-field";
import type {CheckoutFormValues} from "@/features/checkout/schemas/checkout-schema";

const COUNTRIES = [
    {code:"EG",label:"Egypt"},
    { code: "US", label: "United States" },
    { code: "GB", label: "United Kingdom" },
    { code: "DE", label: "Germany" },
    { code: "AE", label: "United Arab Emirates" },
] as const;

function AddressFields({
    prefix,}:{prefix:"shippingAddress" | "billingAddress";}){
    const {
        register,
        control,
        formState: { errors },
    } = useFormContext<CheckoutFormValues>();

    const section = prefix === "shippingAddress" ? "shipping" : "billing";

    const addressErrors = errors[prefix];

    return(
        <div className="grid grid-col-1 gap-4 sm:grid-cols-2">
            <FormField
                label="Full name"
                error={addressErrors?.fullName?.message}
                required
                className="sm:col-span-2"
            >
                {(fieldProps) => (
                    <Input
                        {...fieldProps}
                        autoComplete={`${section} name`}
                        placeholder="Zuhair Jarrar"
                        {...register(`${prefix}.fullName`)}
                    />
                )}
            </FormField>
            <FormField
                label="Street address"
                error={addressErrors?.addressLine1?.message}
                required
                className="sm:col-span-2"
            >
                {(fieldProps) => (
                    <Input
                        {...fieldProps}
                        autoComplete={`${section} address-line1`}
                        placeholder="123 Main St"
                        {...register(`${prefix}.addressLine1`)}
                    />
                )}
            </FormField>

            <FormField
                label="Apartment, suite, etc. (optional)"
                error={addressErrors?.addressLine2?.message}
                className="sm:col-span-2"
            >
                {(fieldProps) => (
                    <Input
                        {...fieldProps}
                        autoComplete={`${section} address-line2`}
                        placeholder="Apt 4B"
                        {...register(`${prefix}.addressLine2`)}
                    />
                )}
            </FormField>

            <FormField
                label="City"
                error={addressErrors?.city?.message}
                required
            >
                {(fieldProps) => (
                    <Input
                        {...fieldProps}
                        autoComplete={`${section} address-level2`}
                        placeholder="Alexandria"
                        {...register(`${prefix}.city`)}
                    />
                )}
            </FormField>

            <FormField
                label="Postal code"
                error={addressErrors?.postalCode?.message}
                hint="4 to 10 digits"
                required
            >
                {(fieldProps) => (
                    <Input
                        {...fieldProps}
                        inputMode="numeric"
                        autoComplete={`${section} postal-code`}
                        placeholder="21500"
                        {...register(`${prefix}.postalCode`)}
                    />
                )}
            </FormField>

            <FormField
                label="Country"
                error={addressErrors?.country?.message}
                required
                className="sm:col-span-2"
            >
                {(fieldProps) => (
                    <Controller
                        control={control}
                        name={`${prefix}.country`}
                        render={({ field }) => (
                            <Select
                                value={field.value ?? ""}
                                onValueChange={(val) => field.onChange(val ?? "")}
                            >
                                <SelectTrigger
                                    {...fieldProps}
                                    ref={field.ref}
                                    onBlur={field.onBlur}
                                    className="w-full"
                                >
                                    <SelectValue placeholder="Select a country" />
                                </SelectTrigger>
                                <SelectContent>
                                    {COUNTRIES.map((country) => (
                                        <SelectItem key={country.code} value={country.code}>
                                            {country.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                )}
            </FormField>
        </div>
    );
}

export function ShippingStep(){
    const {
        register,
        control,
        formState: { errors },
    } = useFormContext<CheckoutFormValues>();

    const billingSameAsShipping = useWatch({
        control,
        name:"billingSameAsShipping",
    });

    return(
        <div className="space-y-8">
            <section className="space-y-4">
                <h2 className="text-lg font-semibold">
                    Contact information
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField
                        label="Email address"
                        error={errors.email?.message}
                        required
                    >
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                {...register("email")}
                            />

                        )}
                    </FormField>

                    <FormField
                        label="Phone number (optional)"
                        error={errors.phone?.message}
                        hint="used only for delivery updates"
                    >
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                type="tel"
                                inputMode="tel"
                                autoComplete="tel"
                                placeholder="+20 100 100 0000"
                                {...register("phone")}
                            ></Input>
                        )}
                    </FormField>
                </div>
            </section>

            <section className="space-y-4 border-t pt-6">
                <h2 className="text-lg font-semibold">
                    Shipping address
                </h2>
                <AddressFields prefix="shippingAddress" />
            </section>

            <section className="space-y-4 border-t pt-6">
                <div className="flex items-center gap-2">
                    <input
                        id="billing-same-as-shipping"
                        type="checkbox"
                        className="h-4 w-4 rounded border-input accent-primary focus-visible:outline-none
                        focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        {...register("billingSameAsShipping")}
                    />
                    <label
                        htmlFor="billing-same-as-shipping"
                        className="text-sm font-medium leading-none"
                    >
                        Billing address is the same as shipping address
                    </label>
                </div>

                {!billingSameAsShipping && (
                    <div className="space-y-4 rounded-lg border bg-muted/20 p-4">
                        <h3 className="text-base font-semibold">Billing address</h3>
                        <AddressFields prefix="billingAddress" />
                    </div>
                )}
            </section>
        </div>
    )
}