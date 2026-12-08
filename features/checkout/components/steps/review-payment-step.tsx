"use client";

import {useFormContext} from "react-hook-form";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import { useCart } from "@/features/cart/hooks/use-cart";
import type {CheckoutFormValues} from "@/features/checkout/schemas/checkout-schema";

interface ReviewPaymentStepProps {
    onEditStep: (step: 1|2) => void;
}

export function ReviewPyamentStep({onEditStep}: ReviewPaymentStepProps) {
    const {
        getValues,
        register,
        formState:{errors},
    } = useFormContext<CheckoutFormValues>();
    const {cart} = useCart();

    const values = getValues();
    const {shippingAddress,billingSameAsShipping,billingAddress} = values;
    const termsError = errors.acceptTerms?.message;

    return(
      <div className="space-y-6">
          <h2 className="text-lg font-semibold">
              REview your order
          </h2>

          <section className="rounded-lg border p-4">
              <div className="flex items-center justify-between gap-1">
                  <h3 className="text-sm font-semibold"></h3>
                      Contact &amp; shipping
                      <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => onEditStep(1)}
                      >
                          Edit
                      </Button>
              </div>

              <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-1">
                  <div>
                      <dt className="text-xs text-muted-foreground">
                          Contact
                      </dt>
                      <dd>{values.email}</dd>
                      {values.phone && <dd>{values.phone}</dd>}
                  </div>

                  <div>
                      <dt className="text-xs text-muted-foreground">Ship to</dt>
                      <dd>{shippingAddress.fullName}</dd>
                      <dd>{shippingAddress.addressLine1}</dd>
                      {shippingAddress.addressLine2 && (<dd>{shippingAddress.addressLine2}</dd>)}
                      <dd>
                          {shippingAddress.city} , {shippingAddress.postalCode} (
                          {shippingAddress.country})
                      </dd>
                  </div>

                  <div className="sm:col-span-2">
                      <dt className="text-xs text-muted-foreground">Billing address</dt>
                      {billingSameAsShipping ? (
                          <dd>Same as shipping address</dd>
                      ) : (
                          <dd>
                              {billingAddress?.fullName}, {billingAddress?.addressLine1},{" "}
                              {billingAddress?.city} {billingAddress?.postalCode} (
                              {billingAddress?.country})
                          </dd>
                      )}
                  </div>
              </dl>
          </section>

          <section className="rounded-lg border p-4">
              <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold">Delivery method</h3>
                  <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => onEditStep(2)}
                  >
                      Edit
                  </Button>
              </div>
              <p className="mt-2 text-sm capitalize">
                  {values.deliveryMethod === "express"
                      ? "Express delivery (1–2 business days · $12.00)"
                      : "Standard delivery (3–5 business days · Free)"}
              </p>
          </section>

          {cart && (
              <section className="rounded-lg border p-4">
                  <h3 className="text-sm font-semibold">
                      Items ({cart.totalQuantity})
                  </h3>
                  <ul className="mt-2 divide-y text-sm">
                      {cart.products.map((item) => (
                          <li
                              key={item.id}
                              className="flex items-center justify-between py-2"
                          >
                <span>
                  {item.title}{" "}
                    <span className="text-muted-foreground">
                    × {item.quantity}
                  </span>
                </span>
                              <span className="font-medium">
                  ${item.discountedTotal.toFixed(2)}
                </span>
                          </li>
                      ))}
                  </ul>
                  <div className="mt-2 flex justify-between border-t pt-2 text-sm font-semibold">
                      <span>Estimated subtotal</span>
                      <span>${cart.discountedTotal.toFixed(2)}</span>
                  </div>
              </section>
          )}

          <section className="space-y-3 rounded-lg border bg-muted/20 p-4">
              <div>
                  <h3 className="text-sm font-semibold">Payment (Demo / Mock)</h3>
                  <p className="text-xs text-muted-foreground">
                      Simulated payment step. These fields are not sent to any server.
                  </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="mock-card-name">Name on card</Label>
                      <Input
                          id="mock-card-name"
                          type="text"
                          defaultValue={shippingAddress.fullName}
                          placeholder="Jane Doe"
                      />
                  </div>
                  <div className="space-y-1.5">
                      <Label htmlFor="mock-card-number">Test card number</Label>
                      <Input
                          id="mock-card-number"
                          type="text"
                          inputMode="numeric"
                          defaultValue="4242 •••• •••• 4242"
                      />
                  </div>
                  <div className="space-y-1.5">
                      <Label htmlFor="mock-card-exp">Expiry</Label>
                      <Input
                          id="mock-card-exp"
                          type="text"
                          defaultValue="12/29"
                      />
                  </div>
              </div>
          </section>

          <section className="space-y-1.5">
              <div className="flex items-start gap-2">
                  <input
                      id="accept-terms"
                      type="checkbox"
                      aria-invalid={Boolean(termsError)}
                      aria-describedby={termsError ? "accept-terms-error" : undefined}
                      className="h-4 w-4 rounded border-input accent-primary focus-visible:outline-none
                      focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      {...register("acceptTerms")}
                  />
                  <label htmlFor="accept-terms" className="text-sm leading-snug">
                      I agree to the terms of service and return policy.
                  </label>
              </div>

              {termsError && (
                  <p
                      id="accept-terms-error"
                      role="alert"
                      className="text-xs font-medium text-destructive"
                  >
                      {termsError}
                  </p>
              )}
          </section>

      </div>
    );
}