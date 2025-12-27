// pages/TicketPricePage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class TicketPricePage extends BasePage {
  private readonly ticketPriceTable: Locator;

  constructor(page: Page) {
    super(page);

    // By.id("ticketPriceTable")
    this.ticketPriceTable = page.locator('#ticketPriceTable');
  }

  // public boolean isTicketPriceTableDisplayed()
  async isTicketPriceTableDisplayed(): Promise<boolean> {
    // Wait for page to load and table to be available
    await this.page.waitForLoadState('domcontentloaded');
    return await this.ticketPriceTable.isVisible({ timeout: 10_000 });
  }
}
