import {z} from 'zod';

export const addressSchema = z.object({
    fullName:z
        .string()
        .trim()
        .min(1,"Full name is required")
        .max(100,"Full name must be 100 characters or fewer"),

    addressLine1:z
        .string()
        .trim()
        .min(1,"Street address is required")
        .max(150,"Street address is too long"),

    addressLine2:z
        .string()
        .trim()
        .max(150,"Address line 2 is too long")
        .transform((val) => (val === "" ? undefined : val))
        .optional(),

    city:z
        .string()
        .trim()
        .min(1,"City is required")
        .max(80,"City is too long"),

    postalCode:z
        .string()
        .trim()
        .min(1,"Postal code is required")
        .regex(/^\d{4,10}$/, "Postal code must contain 4 to 10 digits"),

    country:z
        .string()
        .trim()
        .min(1,"Country is required"),
});

export const contactSchema = z.object({
    email:z
        .string()
        .trim()
        .min(1,"Email is required")
        .regex(/^\S+@\S+\.\S+$/, "Enter a valid email address"),
    phone:z
        .string()
        .trim()
        .refine(
            (val) => val === "" || /^\+?[0-9\s-]{7,15}$/.test(val),
            "Enter a valid phone number"
        )
        .transform((val) => (val === "" ? undefined : val))
        .optional(),


});


export const deliveryMethodSchema = z.object({
    deliveryMethod:z
        .enum(["standard","express"],{
            error:"Choose a delivery method",
        })
});
export const acceptTermsSchema = z.object({
    acceptTerms:z.boolean().refine(
        (val) => val === true , "Please accept terms"
    ),
})

const billingAddressDraftSchema = z.object({
    fullName:z.string().trim(),
    addressLine1:z.string().trim(),
    addressLine2:z.string()
        .trim()
        .transform((val) => (val === "" ? undefined : val))
        .optional(),
    city:z.string().trim(),
    postalCode:z.string().trim(),
    country:z.string().trim(),
});

export const EMPTY_ADDRESS={
    fullName:"",
    addressLine1:"",
    addressLine2:"",
    city:"",
    postalCode:"",
    country:""
};

export const billingSchema = z.object({
    billingSameAsShipping:z
        .boolean(),
    billingAddress:billingAddressDraftSchema.optional(),
})

export const checkoutSchema = z.object({
    ...contactSchema.shape,
    shippingAddress:addressSchema,
    ...deliveryMethodSchema.shape,
    billingSameAsShipping:z.boolean(),
    billingAddress:billingAddressDraftSchema.optional(),
    ...acceptTermsSchema.shape,
}).superRefine((data,ctx) => {
    if(!data.billingSameAsShipping){
        const result = addressSchema.safeParse({
            ...EMPTY_ADDRESS,
            ...data.billingAddress,
        });

        if(!result.success){
            for(const issue of result.error.issues){
                ctx.addIssue({
                    code:"custom",
                    message:issue.message,
                    path:["billingAddress",...issue.path],
                });
            }
        }
    }
})
export type AddressValues = z.infer<typeof addressSchema>;
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;