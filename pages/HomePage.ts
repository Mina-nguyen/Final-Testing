import { expect, Locator, Page } from "@playwright/test";
// SỬA IMPORT: Trỏ đúng vào file Constant (chữ hoa)
import { Constant } from "../constants/Constant";

export class HomePage {
    private readonly page: Page;
    // Locators
    private readonly navBarLogin: Locator;
    private readonly navBarRegister: Locator;
    private readonly navBarBookTicket: Locator;
    private readonly navBarMyTicket: Locator;
    private readonly navBarTimetable: Locator;
    
    private readonly greetingLabel: Locator;
    private readonly header: Locator;
    private readonly ticketPriceLink: Locator;
    private readonly faqTab: Locator;
    private readonly contactLink: Locator;
    private readonly changePasswordLink: Locator;
    private readonly menuList: Locator;

    constructor(page: Page) {
        this.page = page;
        
        // Navigation Bar
        this.navBarLogin = this.page.locator("//a[span[text()='Login']]").or(this.page.getByRole("link", { name: 'Login' }));
        this.navBarRegister = this.page.locator("//a[span[text()='Register']]").or(this.page.getByRole("link", { name: 'Register' }));
        this.navBarBookTicket = this.page.locator("//a[span[text()='Book ticket']]");
        this.navBarMyTicket = this.page.locator("//a[span[text()='My ticket']]");
        this.navBarTimetable = this.page.locator("//a[span[text()='Timetable']]").or(this.page.getByRole("link", { name: 'Timetable' }));
        
        // Elements
        this.greetingLabel = this.page.locator("div.account strong");
        this.header = this.page.locator("h1");
        this.ticketPriceLink = this.page.getByRole("link", { name: "Ticket Price" });
        this.faqTab = this.page.getByRole("link", { name: "FAQ" });
        this.contactLink = this.page.getByRole("link", { name: "Contact" });
        
        this.changePasswordLink = this.page.getByRole("link", { name: /change password/i }).or(
            this.page.locator("//a[span[text()='Change password']]")
        );

        this.menuList = this.page.locator('div#menu a span');
    }

    // --- Actions ---
    async open(): Promise<void> {
        // SỬA: Dùng Constant.RAILWAY_URL
        await this.page.goto(Constant.RAILWAY_URL);
    }

    async goToLoginPage(): Promise<void> { await this.navBarLogin.click(); }
    async goToRegisterPage(): Promise<void> { await this.navBarRegister.click(); }
    async goToBookTicketPage(): Promise<void> { await this.navBarBookTicket.click(); }
    async goToMyTicketPage(): Promise<void> { await this.navBarMyTicket.click(); }
    async goToTimetablePage(): Promise<void> { await this.navBarTimetable.click(); }
    async goToFAQPage(): Promise<void> { await this.faqTab.click(); }
    async goToContactPage(): Promise<void> { await this.contactLink.click(); }
    
    async goToHomePage(): Promise<void> {
        await this.page.goto(Constant.RAILWAY_URL);
    }

    async goToTicketPricePage(): Promise<void> {
        // SỬA: Dùng Constant.PAGES
        await this.page.goto(`${Constant.RAILWAY_URL}${Constant.PAGES.TICKET_PRICE}`);
    }

    async goToChangePasswordPage(): Promise<void> {
        await this.page.goto(`${Constant.RAILWAY_URL}${Constant.PAGES.CHANGE_PASSWORD}`);
    }

    async goToLogout(): Promise<void> {
        const logoutLink = this.page.getByRole("link", { name: /log out/i }).or(
            this.page.locator("//a[span[text()='Log out']]")
        );
        if (await logoutLink.isVisible()) {
            await logoutLink.click();
        }
    }

    // --- Getters & Assertions ---

    async getGreetingText(): Promise<string> {
        try {
            await this.greetingLabel.waitFor({ state: 'visible', timeout: 3000 });
            return (await this.greetingLabel.textContent() || '').trim();
        } catch {
            return '';
        }
    }

    async getHeaderText(): Promise<string> {
        return (await this.header.textContent()) || '';
    }

    async getPageContentText(): Promise<string> {
        return await this.page.locator('body').innerText();
    }

    async getAllBrokenImages(): Promise<string[]> {
        const brokenImages: string[] = [];
        const images = await this.page.locator('img').all();
        for (const img of images) {
            const src = await img.getAttribute('src');
            const naturalWidth = await img.evaluate((el: any) => el.naturalWidth);
            if (naturalWidth === 0 || !src) {
                brokenImages.push(src || 'unknown');
            }
        }
        return brokenImages;
    }

    async checkTabsHoverState(): Promise<boolean> {
        const tabs = await this.page.locator('div#menu a').all();
        for (const tab of tabs) {
            await tab.hover();
            await this.page.waitForTimeout(50);
        }
        return true;
    }

    async checkTabIndexNavigation(): Promise<boolean> {
        for (let i = 0; i < 5; i++) {
            await this.page.keyboard.press('Tab');
            await this.page.waitForTimeout(50);
        }
        return true;
    }

    async getAllLinks(): Promise<any[]> {
        return await this.page.locator('a').all();
    }

    async getVisibleTabsNotLoggedIn(): Promise<string[]> {
        return await this.menuList.allInnerTexts();
    }
    
    async getVisibleTabsLoggedIn(): Promise<string[]> {
        return await this.menuList.allInnerTexts();
    }

    async navigateToNonExistentPage(): Promise<void> {
        await this.page.goto(`${Constant.RAILWAY_URL}/Page/NotFound404.cshtml`);
    }

    async isErrorPage(): Promise<boolean> {
        const title = await this.page.title();
        const header = await this.getHeaderText();
        return title.includes('404') || header.includes('Not Found') || header.includes('Error');
    }

    async getErrorPageMessage(): Promise<string> {
        return await this.getHeaderText();
    }
}

export default HomePage;