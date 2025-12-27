import { Page, Locator } from '@playwright/test';
import { Constant } from '../constants/Constant';
import { Ticket } from '../models/Ticket';
import { Station } from '../types/Station';
import { SeatType } from '../types/SeatType';

export class BookTicketPage {
    private readonly page: Page;
    // Locators cho form đặt vé
    private readonly departDateSelect: Locator;
    private readonly departStationSelect: Locator;
    private readonly arriveStationSelect: Locator;
    private readonly seatTypeSelect: Locator;
    private readonly ticketAmountSelect: Locator;
    private readonly submitBtn: Locator;
    
    // Locators cho phần hiển thị kết quả
    private readonly header: Locator;
    private readonly successTableResult: Locator; // Dòng chứa vé vừa đặt thành công

    constructor(page: Page) {
        this.page = page;
        
        this.departDateSelect = page.locator('select[name="Date"]');
        this.departStationSelect = page.locator('select[name="DepartStation"]');
        this.arriveStationSelect = page.locator('select[name="ArriveStation"]');
        this.seatTypeSelect = page.locator('select[name="SeatType"]');
        this.ticketAmountSelect = page.locator('select[name="TicketAmount"]');
        this.submitBtn = page.locator('input[type="submit"]');
        
        this.header = page.locator('h1');
        // Giả sử sau khi book xong, vé hiện ở bảng "MyTable", dòng dữ liệu đầu tiên
        this.successTableResult = page.locator('table.MyTable tr.OddRow').first();
    }

    // Hành động đặt vé
    async bookTicket(ticket: Ticket): Promise<void> {
        // 1. Chọn ngày đi
        // Lưu ý: Dropdown ngày thường thay đổi dynamic. 
        // Để an toàn, ta thử chọn theo Label (M/d/yyyy), nếu lỗi thì chọn ngày đầu tiên (index 0)
        try {
            const dateStr = Constant.formatDate(ticket.departDate);
            await this.departDateSelect.selectOption({ label: dateStr });
        } catch (e) {
            console.log("Warning: Could not select exact date label, selecting first available date.");
            await this.departDateSelect.selectOption({ index: 0 });
        }

        // 2. Chọn các thông tin khác
        await this.departStationSelect.selectOption({ label: ticket.departFrom });
        // Chờ một chút để trang load lại (nếu web có hành vi reload khi chọn Ga đi)
        await this.page.waitForTimeout(500); 

        await this.arriveStationSelect.selectOption({ label: ticket.arriveAt });
        await this.seatTypeSelect.selectOption({ label: ticket.seatType });
        await this.ticketAmountSelect.selectOption({ label: ticket.amount.toString() });

        // 3. Click nút đặt vé
        await this.submitBtn.click();
    }

    async getHeaderText(): Promise<string> {
        return (await this.header.textContent()) || '';
    }

    // --- HÀM MỚI (FIX BUG): Lấy thông tin vé đã đặt để verify ---
    async getBookedTicket(): Promise<Ticket> {
        // Đợi bảng kết quả hiện ra
        await this.successTableResult.waitFor({ state: 'visible', timeout: 10000 });

        // Lấy text từ các cột (Cấu trúc bảng Railway: DepartStation, ArriveStation, SeatType, DepartDate, ..., Amount)
        // Cột 1: Depart Station
        const departFrom = await this.successTableResult.locator('td').nth(0).textContent();
        // Cột 2: Arrive Station
        const arriveAt = await this.successTableResult.locator('td').nth(1).textContent();
        // Cột 3: Seat Type
        const seatType = await this.successTableResult.locator('td').nth(2).textContent();
        // Cột 4: Depart Date
        const departDate = await this.successTableResult.locator('td').nth(3).textContent();
        // Cột 7: Amount (Index là 6)
        const amount = await this.successTableResult.locator('td').nth(6).textContent();

        // Trả về object Ticket để so sánh trong file test
        return {
            departFrom: (departFrom?.trim()) as Station,
            arriveAt: (arriveAt?.trim()) as Station,
            seatType: (seatType?.trim()) as SeatType,
            // Dùng hàm parseDate trong Constant để chuyển text thành Date object
            departDate: Constant.parseDate(departDate?.trim() || ''),
            amount: parseInt(amount?.trim() || '0')
        };
    }
}