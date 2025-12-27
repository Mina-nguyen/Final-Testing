import { type Page, type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { User } from '../models/User';

export class LoginPage extends BasePage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginBtn: Locator;
    readonly welcomeText: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.loginBtn = page.locator('input[value="Login"]');
        // Locator xác định login thành công (Text: Welcome ...)
        this.welcomeText = page.locator('div.account strong'); 
    }

    async login(user: User) {
        // 1. Điền thông tin
        await this.emailInput.fill(user.email);
        await this.passwordInput.fill(user.password);
        
        // 2. Click Login
        await this.loginBtn.click();

        // 3. QUAN TRỌNG: Chờ đến khi dòng chữ "Welcome [email]" xuất hiện
        // Điều này đảm bảo quá trình Login đã hoàn tất 100% trước khi test chạy tiếp
        try {
            await this.welcomeText.waitFor({ state: 'visible', timeout: 15000 });
        } catch (e) {
            console.log("Login warning: Welcome text did not appear (Could be invalid login test case)");
        }
    }
}