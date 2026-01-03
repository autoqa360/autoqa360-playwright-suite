import { test } from "../fixtures";
import type { Page } from "@playwright/test";
import LoginPage from "../../pages/LoginPage";
import CheckoutInfoPage from "../../pages/CheckoutInfoPage";
import CheckoutOverviewPage from "../../pages/CheckoutOverviewPage";
import OrderConfirmPage from "../../pages/OrderConfirmPage";

/**
 * Helper function to perform the complete order purchase flow.
 */
async function completeOrderFlow(loginPage: LoginPage, page: Page) {
  // use the shared loginPage fixture which already navigates to login
  const productPage = await loginPage.login("standard_user", "secret_sauce");
  await productPage.expectProductsLabelToBeVisible();
  await productPage.selectSortOrderByNameDescending();
  await productPage.addToCartAndValidate();

  const cartPage = await productPage.clickCartIcon();
  await cartPage.expectYourCartLabelToBeVisible();

  const checkoutInfoPage: CheckoutInfoPage = await cartPage.clickCheckoutButton();
  await checkoutInfoPage.expectCheckoutInfoLabelToBeVisible();
  await checkoutInfoPage.fillCheckoutForm("AutomationUser","Test","117021");

  const checkoutOverviewPage: CheckoutOverviewPage = await checkoutInfoPage.clickContinueButton();
  await checkoutOverviewPage.expectCheckoutOverviewLabelToBeVisible();
  await checkoutOverviewPage.getOrderSummary();

  const orderConfirmPage: OrderConfirmPage = await checkoutOverviewPage.clickFinishButton();
  await orderConfirmPage.expectOrderCompleteLabelToBeVisible();
  await orderConfirmPage.expectConfirmationMessageToBeVisible();
}

// ------------------- Test -------------------

test.describe("Order Purchase Flow", () => {
  test("should complete order flow successfully with valid data", async ({ loginPage, page }) => {
    await completeOrderFlow(loginPage, page);
  });
});
