"use client";
import {useState, useEffect, useRef} from "react";
import Link from "next/link";
import {FormProvider, useForm,type FieldPath} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Button,buttonVariants} from "@/components/ui/button";
import{Skeleton} from "@/components/ui/skeleton";
import {useCart} from "@/features/cart/hooks/use-cart";

import{
    checkoutSchema,
    EMPTY_ADDRESS,
    type CheckoutFormValues,
} from "@/features/checkout/schemas/checkout-schema";
import StepIndicator from "./steps/step-indicator";
import {ShippingStep} from "@/features/checkout/components/steps/shipping-step";
import {DeliverStep} from "@/features/checkout/components/steps/delivery-step";
import {ReviewPyamentStep} from "@/features/checkout/components/steps/review-payment-step";
import {useRouter} from "next/navigation";
import {useCreateOrder} from "@/features/checkout/hooks/use-create-order";
import {buildOrderPayload} from "@/features/checkout/api/checkout-api";

const SHIPPING_FIELDS:FieldPath<CheckoutFormValues>[] = [
    "email",
    "phone",
    "shippingAddress.fullName",
    "shippingAddress.addressLine1",
    "shippingAddress.addressLine2",
    "shippingAddress.city",
    "shippingAddress.postalCode",
    "shippingAddress.country",
];

const BILLING_FIELDS:FieldPath<CheckoutFormValues>[] = [
    "billingAddress.fullName",
    "billingAddress.addressLine1",
    "billingAddress.addressLine2",
    "billingAddress.city",
    "billingAddress.postalCode",
    "billingAddress.country",
];

export function CheckoutFlow() {
    const router = useRouter();
    const {cart,isLoading} = useCart();
    const createORderMutation = useCreateOrder();
    const [step,setStep] = useState<1|2|3>(1);
    const stepContainerRef = useRef<HTMLDivElement>(null);
    const isFirstRender = useRef(true);
    const methods = useForm<CheckoutFormValues>({
        resolver:zodResolver(checkoutSchema),
        mode:"onTouched",
        shouldFocusError:true,
        defaultValues:{
            email: "",
            phone: "",
            shippingAddress: {...EMPTY_ADDRESS},
            deliveryMethod: "standard",
            billingSameAsShipping: true,
            billingAddress: {...EMPTY_ADDRESS},
            acceptTerms: false
        },
    });
    const {isSuccess,reset:resetOrderMutations} = createORderMutation;
    const {reset: resetForm} = methods;

    useEffect(() => {
        if(isFirstRender.current){
            isFirstRender.current = false;
            return;
        }
        stepContainerRef.current?.focus();
    },[step]);

    useEffect(() => {
        if(!isSuccess) return;
        return() => {
            resetOrderMutations();
            resetForm();
            setStep(1);
        };
    },[isSuccess,resetOrderMutations,resetForm]);
    const isSubmittingOrder =
        methods.formState.isSubmitting ||
        createORderMutation.isPending ||
        createORderMutation.isSuccess;
    if(isLoading){
        return(
            <div className="space-y-6">
                <Skeleton className="h-12 w-full"></Skeleton>
                <Skeleton className="h-96 w-full"></Skeleton>
            </div>
        );
    }

    if(createORderMutation.isSuccess){
        return(
          <div
          role="status"
          className="flex flex-col items-center justify-center
          gap-2 rounded-lg border py-16 text-center "
          >
            <p className="text-base font-medium">
                Order Confirmed!
            </p>
              <p className="text-sm text-muted-foreground">
                  Redirecting to your confirmation details...
              </p>
          </div>
        );
    }


    if(!cart || cart.products.length === 0){
        return(
          <div className="flex flex-col items-center justify-center gap-3 rounded-lg border
          border-dashed py-16 text-center ">
            <h2 className="text-lg font-semibold">
                Your cart is empty
            </h2>

              <p className="max-w-sm text-sm text-muted-foreground">
                  Add at least one item to your cart before checking out.
              </p>
              <Link href="/products" className={buttonVariants()} >
                  Browse products
              </Link>
          </div>
        );
    }
    const activeCartId = cart.id;
    async function handleNextStep(){
        if(step === 1){
            const sameBilling = methods.getValues("billingSameAsShipping");
            const fieldsToValidates = sameBilling ? SHIPPING_FIELDS : [...SHIPPING_FIELDS, ...BILLING_FIELDS];

            const isValid = await methods.trigger(fieldsToValidates,{
                shouldFocus:true,
            });

            if(isValid){
                setStep(2);
            }
            return;
        }

        if(step === 2){
            const isValid = await methods.trigger(["deliveryMethod"],{
                shouldFocus:true,
            });
            if(isValid){
                setStep(3);
            }
        }
    }

    function handleFormSubmit(values:CheckoutFormValues){
        if(createORderMutation.isPending || createORderMutation.isSuccess){
            return;
        }
        const payload = buildOrderPayload(activeCartId,values);
        createORderMutation.mutate(payload,{
            onSuccess: (response) => {
                router.replace(`/checkout/confirmation?orderId=${encodeURIComponent(response.orderId)}`);
            },
        });
    }

    return (
      <FormProvider {...methods}>
          <div className="space-y-8">
              <StepIndicator currentStep={step}/>
              <form
              noValidate
              onSubmit={(e) => {
                  if(isSubmittingOrder){
                      e.preventDefault();
                      return;
                  }
                  if(step < 3) {
                    e.preventDefault();
                    void handleNextStep();
                    return;
                  }
                  void methods.handleSubmit(handleFormSubmit)(e);
              }}
              className="space-y-8 rounded-lg border p-6"
              >
                  {createORderMutation.isError && (
                      <div
                      role="alert"
                      className="rounded-md border border-destructive/40
                      bg-destructive/10 px-4 py-3 text-sm text-destructive"
                      >
                        Coult not place your order ({createORderMutation.error.message})
                          Please try again.
                      </div>
                  )}
                  <div ref={stepContainerRef} tabIndex={-1} className="outline-none">
                  {step === 1 && <ShippingStep></ShippingStep>}
                  {step === 2 && (
                          <DeliverStep></DeliverStep>
                  )}
                  {step === 3 && (
                      <ReviewPyamentStep onEditStep={(target) => {
                          if(!isSubmittingOrder) setStep(target);
                      }}
                      />
                  )}
                  </div>

                  <div className="flex items-center justify-between border-t pt-6">
                      {step > 1 ? (
                          <Button type="button"
                            variant="outline"
                                  disabled={isSubmittingOrder}
                            onClick={() => setStep((s) => (s== 3 ? 2 : 1))}
                          >
                              Back
                          </Button>
                      ):(
                          <Link
                          href="/cart"
                          className={buttonVariants({variant: "ghost"})}
                          >
                              Back to cart
                          </Link>
                      )}
                      {step < 3 ? (
                          <Button type="submit" >
                              Continue
                          </Button>
                      ):(
                          <Button type="submit" disabled={isSubmittingOrder}>
                              {isSubmittingOrder ?  "Placing order..." : "Place order"}
                          </Button>
                      )}
                  </div>
              </form>
          </div>
      </FormProvider>
    );
}