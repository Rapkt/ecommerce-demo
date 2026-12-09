import { expect, test } from "@playwright/test";

test.describe("Storefront checkout flow", () => {
    test("browses products, adds an item to the cart, and completes checkout", async ({
                                                                                          page,
                                                                                      }) => {
        await page.goto("/products");

        const firstProductCard = page.locator('main a[href^="/products/"]').first();
        await expect(firstProductCard).toBeVisible();
        await firstProductCard.click();

        await expect(page).toHaveURL(/\/products\/\d+/);

        const productHeading = page.getByRole("heading", { level: 1 });
        await expect(productHeading).toBeVisible();
        const productTitle = (await productHeading.textContent())?.trim() ?? "";
        expect(productTitle.length).toBeGreaterThan(0);

        const cartLink = page.locator('header a[href="/cart"]');
        await expect(cartLink).toContainText(/\d+/);
        const initialCartText = (await cartLink.textContent())?.trim();

        const addToCartButton = page.getByRole("button", { name: /add to cart/i });
        await expect(addToCartButton).toBeEnabled();
        await addToCartButton.click();

        await expect(cartLink).not.toHaveText(initialCartText ?? "");
        await cartLink.click();

        await expect(page).toHaveURL(/\/cart$/);
        await expect(page.getByText(productTitle).first()).toBeVisible();

        const proceedToCheckout = page
            .getByRole("link", { name: /proceed to checkout/i })
            .or(page.getByRole("button", { name: /proceed to checkout/i }));
        await proceedToCheckout.click();

        await expect(page).toHaveURL(/\/checkout$/);

        await page.getByLabel(/email address/i).fill("jane@example.com");
        await page.getByLabel(/full name/i).fill("Jane Doe");
        await page.getByLabel(/street address/i).fill("123 Main St");
        await page.getByLabel(/city/i).fill("Alexandria");
        await page.getByLabel(/postal code/i).fill("21500");

        await page.getByLabel(/country/i).click();
        await page.getByRole("option", { name: "Egypt" }).click();

        await page.getByRole("button", { name: /continue/i }).click();

        const expressOption = page.getByRole("radio", {
            name: /express delivery/i,
        });
        await expect(expressOption).toBeVisible();
        await expressOption.click();

        await page.getByRole("button", { name: /continue/i }).click();

        const termsCheckbox = page.getByRole("checkbox", {
            name: /terms of service/i,
        });
        await expect(termsCheckbox).toBeVisible();
        await termsCheckbox.check();

        await page.getByRole("button", { name: /place order/i }).click();

        await expect(page).toHaveURL(
            /\/checkout\/confirmation\?orderId=ORD-[A-Z0-9]+/
        );
        await expect(
            page.getByRole("heading", { name: /thank you for your order/i })
        ).toBeVisible();

        const orderNumber = page.getByText(/ORD-[A-Z0-9]+/);
        await expect(orderNumber).toBeVisible();
        const confirmedOrderId = (await orderNumber.textContent())?.trim() ?? "";

        await page.reload();
        await expect(page.getByText(confirmedOrderId)).toBeVisible();
    });
});