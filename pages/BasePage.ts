import { type Page, type Locator } from '@playwright/test';

export class BasePage {
    readonly page: Page;
    readonly logoutTabLocator: Locator;
    readonly changePasswordTabLocator: Locator;
    readonly myTicketTabLocator: Locator;
    readonly bookTicketTabLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        // Dùng CSS Selector đơn giản và ổn định hơn XPath
        this.logoutTabLocator = page.locator('a[href="/Account/Logout"]'); 
        this.changePasswordTabLocator = page.locator('a[href="/Account/ChangePassword.cshtml"]');
        this.myTicketTabLocator = page.locator('a[href="/Page/ManageTicket.cshtml"]');
        this.bookTicketTabLocator = page.locator('a[href="/Page/BookTicketPage.cshtml"]');
    }

    async goToLogoutPage(): Promise<void> {
        // Playwright tự động chờ element visible khi gọi click(), không cần waitFor thủ công
        await this.logoutTabLocator.click(); 
    }

    async goToChangePasswordPage(): Promise<void> {
        await this.changePasswordTabLocator.click();
    }

    async goToMyTicketPage(): Promise<void> {
        await this.myTicketTabLocator.click();
    }
    
    async goToBookTicketPage(): Promise<void> {
        await this.bookTicketTabLocator.click();
    }

    // Hàm check Logout tab có hiện không (dùng cho Assertion)
    async isLogoutTabVisible(): Promise<boolean> {
        try {
            await this.logoutTabLocator.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }
}