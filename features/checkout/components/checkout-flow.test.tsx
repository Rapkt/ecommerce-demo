import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CheckoutFlow } from "./checkout-flow";

const mockReplace = vi.fn();
const mockCreateOrder = vi.fn();

vi.mock("next/navigation", () => ({
    useRouter: () => ({
        replace: mockReplace,
    }),
}));

vi.mock("@/features/cart/hooks/use-cart", async (importOriginal) => {
    const actual =
        await importOriginal<typeof import("@/features/cart/hooks/use-cart")>();
    return {
        ...actual,
        useCart: () => ({
            cart: {
                id: 1,
                userId: 1,
                products: [
                    {
                        id: 10,
                        title: "Test Headphones",
                        price: 99,
                        quantity: 2,
                        total: 198,
                        discountPercentage: 0,
                        discountedTotal: 198,
                        thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg",
                    },
                ],
                total: 198,
                discountedTotal: 198,
                totalProducts: 1,
                totalQuantity: 2,
            },
            isLoading: false,
        }),
    };
});

vi.mock("../api/checkout-api", async (importOriginal) => {
    const actual =
        await importOriginal<typeof import("../api/checkout-api")>();
    return {
        ...actual,
        createOrder: (...args: Parameters<typeof actual.createOrder>) =>
            mockCreateOrder(...args),
    };
});

function renderCheckout() {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    });

    return render(
        <QueryClientProvider client={queryClient}>
            <CheckoutFlow />
        </QueryClientProvider>
    );
}

describe("CheckoutFlow", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("shows validation messages and focuses the first invalid field when submitting an empty step", async () => {
        const user = userEvent.setup();
        renderCheckout();

        await user.click(screen.getByRole("button", { name: /continue/i }));

        expect(await screen.findByText("Email is required")).toBeInTheDocument();
        expect(screen.getByText("Full name is required")).toBeInTheDocument();
        expect(screen.getByText("Street address is required")).toBeInTheDocument();
        expect(screen.getByText("City is required")).toBeInTheDocument();
        expect(screen.getByText("Postal code is required")).toBeInTheDocument();
        expect(screen.getByText("Country is required")).toBeInTheDocument();

        expect(screen.getByLabelText(/email address/i)).toHaveFocus();
    });

    it("calls the order mutation with the expected payload on a valid submission", async () => {
        const user = userEvent.setup();
        mockCreateOrder.mockResolvedValueOnce({
            orderId: "ORD-TEST1234",
            status: "confirmed",
            createdAt: "2026-12-08T12:00:00.000Z",
        });

        renderCheckout();

        await user.type(
            screen.getByLabelText(/email address/i),
            "  jane@example.com "
        );
        await user.type(screen.getByLabelText(/full name/i), "Jane Doe");
        await user.type(screen.getByLabelText(/street address/i), "123 Main St");
        await user.type(screen.getByLabelText(/city/i), "Alexandria");
        await user.type(screen.getByLabelText(/postal code/i), "21500");

        await user.click(screen.getByLabelText(/country/i));
        await user.click(await screen.findByRole("option", { name: "Egypt" }));

        await user.click(screen.getByRole("button", { name: /continue/i }));

        const expressRadio = await screen.findByRole("radio", {
            name: /express delivery/i,
        });
        await user.click(expressRadio);
        await user.click(screen.getByRole("button", { name: /continue/i }));

        const termsCheckbox = await screen.findByRole("checkbox", {
            name: /terms of service/i,
        });
        await user.click(termsCheckbox);
        await user.click(screen.getByRole("button", { name: /place order/i }));

        await waitFor(() => {
            expect(mockCreateOrder).toHaveBeenCalledTimes(1);
        });

        const expectedAddress = {
            fullName: "Jane Doe",
            addressLine1: "123 Main St",
            addressLine2: undefined,
            city: "Alexandria",
            postalCode: "21500",
            country: "EG",
        };

        expect(mockCreateOrder).toHaveBeenCalledWith(
            {
                cartId: 1,
                contact: { email: "jane@example.com" },
                shippingAddress: expectedAddress,
                billingAddress: expectedAddress,
                deliveryMethod: "express",
            },
            expect.anything()
        );

        const sentPayload = mockCreateOrder.mock.calls[0][0];
        expect(sentPayload).not.toHaveProperty("total");
        expect(sentPayload).not.toHaveProperty("discountedTotal");

        await waitFor(() => {
            expect(mockReplace).toHaveBeenCalledWith(
                "/checkout/confirmation?orderId=ORD-TEST1234"
            );
        });
    });
});