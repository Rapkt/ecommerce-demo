import {describe , expect, it} from "vitest";
import {checkoutSchema,EMPTY_ADDRESS} from "@/features/checkout/schemas/checkout-schema";
import {email} from "zod";

const validBaseInput = {
    email: "  jane@example.com",
    phone:"",
    shippingAddress:{
        fullName:"     Jane Doe  ",
        addressLine1:"123 Main st",
        addressLine2:"",
        city:"alexandria",
        postalCode:"21500",
        country:"EG",
    },
    deliveryMethod:"standard" as const,
    billingSameAsShipping:true,
    billingAddress:{...EMPTY_ADDRESS},
    acceptTerms:true,
};

describe("Checkout Schema", () => {
    it("accepts valid input, trims whitespace, and converts emtpy optional string to undefined", () =>{
        const result = checkoutSchema.safeParse(validBaseInput);

        expect(result.success).toBe(true);
        if(result.success){
            expect(result.data.email).toBe("jane@example.com");
            expect(result.data.phone).toBeUndefined();
            expect(result.data.shippingAddress.fullName).toBe("Jane Doe");
            expect(result.data.shippingAddress.addressLine2).toBeUndefined();
        }
    });

    it("rejects an invalid email with a human-redable message", () =>{
        const result = checkoutSchema.safeParse({
            ...validBaseInput,
            email:"not-an-email",
        });

        expect(result.success).toBe(false);
        if(!result.success){
            const emailIssue = result.error.issues.find((i) => i.path[0] === "email");
            expect(emailIssue?.message).toBe("Enter a valid email address");
        }
    });

    it("rejects a postal code containing letters", () => {
        const result = checkoutSchema.safeParse({
            ...validBaseInput,
            shippingAddress: {
                ...validBaseInput.shippingAddress,
                postalCode: "AB123",
            },
        });

        expect(result.success).toBe(false);
        if (!result.success) {
            const postalIssue = result.error.issues.find(
                (i) => i.path.join(".") === "shippingAddress.postalCode"
            );
            expect(postalIssue?.message).toBe(
                "Postal code must contain 4 to 10 digits"
            );
        }
    });

    it("attaches errors to specific billing fields when billingSameAsShipping is false", () => {
        const result = checkoutSchema.safeParse({
            ...validBaseInput,
            billingSameAsShipping: false,
            billingAddress: {
                ...EMPTY_ADDRESS,
                fullName: "Jane Doe",
                addressLine1: "456 Billing Rd",
                // Missing city, postalCode, and country
            },
        });

        expect(result.success).toBe(false);
        if (!result.success) {
            const paths = result.error.issues.map((i) => i.path.join("."));
            expect(paths).toContain("billingAddress.city");
            expect(paths).toContain("billingAddress.postalCode");
            expect(paths).toContain("billingAddress.country");
        }
    });

    it("passes with empty billing fields when billingSameAsShipping is true", () => {
        const result = checkoutSchema.safeParse({
            ...validBaseInput,
            billingSameAsShipping: true,
            billingAddress: { ...EMPTY_ADDRESS },
        });

        expect(result.success).toBe(true);
    });
})