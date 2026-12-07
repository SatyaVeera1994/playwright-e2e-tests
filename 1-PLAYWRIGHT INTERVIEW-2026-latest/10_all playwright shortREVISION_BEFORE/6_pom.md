## 7. Explain Page Object Model (POM) implementation in Playwright

Page Object Model is a design pattern where each web page is created as a separate class. The page class contains locators and reusable methods. Test cases call these methods instead of directly using locators. This improves readability, reusability, and maintenance. If a locator changes, I update it only in the page class, making the framework easy to maintain

import { Locator, Page } from "@playwright/test";

export class LoginPortalDashboard {
readonly page: Page;
readonly page: Page;

readonly emailLocator: Locator;
readonly passwordLocator: Locator;
readonly signInButtonLocator: Locator;
readonly homeLocator: Locator;

constructor(page: Page) {
this.page = page;

    this.emailLocator = page.getByLabel("Enter your email");

    this.passwordLocator = page.getByLabel("Enter your password");

    this.signInButtonLocator = page.getByRole("button", {
      name: "SIGN IN",
    });

    this.homeLocator = page.getByRole("link", {
      name: "Home",
    });

}

async enterEmail(email: string) {
await this.emailLocator.fill(email);
}

async enterPassword(password: string) {
await this.passwordLocator.fill(password);
}

async clickSignIn() {
await this.signInButtonLocator.click();
}

async login(email: string, password: string) {
await this.enterEmail(email);
await this.enterPassword(password);
await this.clickSignIn();
}

async clickHome() {
await this.homeLocator.click();
}
}
Test file

import { test, expect } from "@playwright/test";
import { LoginPortalDashboard } from "./LoginPortalDashboard";

test("Login Portal", async ({ page }) => {

const loginPage = new LoginPortalDashboard(page);

await page.goto("https://example.com/login");

await loginPage.login(
"test@example.com",
"Password123"
);

await expect(loginPage.homeLocator).toBeVisible();
});
