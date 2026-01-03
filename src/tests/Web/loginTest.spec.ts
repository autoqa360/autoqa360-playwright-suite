import { expect, test } from "../fixtures";

// ------------------- Test -------------------

test.describe("Login Tests", () => {
  test("should login successfully with valid credentials", async ({ loginPage }) => {
    const productPage = await loginPage.login("standard_user", "secret_sauce");
    await productPage.expectProductsLabelToBeVisible();
  });

  test("should display error with invalid credentials", async ({ loginPage }) => {
    const errorText = await loginPage.loginExpectFailure("invalid_user", "wrong_password");
    expect(errorText.trim()).not.toBe("");
  });

  test("should visually validate login screen", async ({ page }) => {
    // The `loginPage` fixture already navigates to the login screen, take a single screenshot
    const screenshotBuffer = await page.screenshot();
    expect(screenshotBuffer).toMatchSnapshot("expected_login_screenshot.png");
  });

});
