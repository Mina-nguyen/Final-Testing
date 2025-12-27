import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Ticket } from '../models/Ticket';

export class BookTicketPage extends BasePage {
    readonly departDateSelectLocator: Locator;
    readonly departFromSelectLocator: Locator;
    readonly arriveAtSelectLocator: Locator;
    readonly seatTypeSelectLocator: Locator;
    readonly ticketAmountSelectLocator: Locator;
    readonly bookTicketBtn: Locator;
    readonly successHeader: Locator;

    constructor(page: Page) {
        super(page);
        this.departDateSelectLocator = page.locator('select[name="Date"]');
        this.departFromSelectLocator = page.locator('select[name="DepartStation"]');
        this.arriveAtSelectLocator = page.locator('select[name="ArriveStation"]');
        this.seatTypeSelectLocator = page.locator('select[name="SeatType"]');
        this.ticketAmountSelectLocator = page.locator('select[name="TicketAmount"]');
        this.bookTicketBtn = page.locator('input[value="Book ticket"]');
        this.successHeader = page.locator('h1[align="center"]');
    }

    async bookTicket(ticket: Ticket) {
        // Xóa bỏ các lệnh waitFor thừa thãi gây lỗi
        // Chọn ngày đầu tiên (Index 0) để tránh lỗi format ngày tháng
        await this.departDateSelectLocator.selectOption({ index: 0 }); 

        await this.departFromSelectLocator.selectOption({ label: ticket.departFrom });
        await this.arriveAtSelectLocator.selectOption({ label: ticket.arriveAt });
        await this.seatTypeSelectLocator.selectOption({ label: ticket.seatType });
        await this.ticketAmountSelectLocator.selectOption({ label: ticket.amount.toString() });
        
        await this.bookTicketBtn.click();
    }

    async getHeaderText(): Promise<string> {
        return (await this.successHeader.textContent()) || '';
    }
}