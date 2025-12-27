export const Constant = {
    RAILWAY_URL: 'http://railwayb2.somee.com/' as const,

    // Thêm phần này để định nghĩa các trang con
    PAGES: {
        LOGIN: "Account/Login",
        REGISTER: "Account/Register",
        BOOK_TICKET: "Page/BookTicketPage.cshtml",
        TICKET_PRICE: "Page/TicketPricePage.cshtml",
        CHANGE_PASSWORD: "Account/ChangePassword.cshtml",
        MY_TICKET: "Page/ManageTicket.cshtml",
        TIMETABLE: "TrainTimeTable.cshtml",
        CONTACT: "Page/Contact.cshtml",
        FAQ: "Page/FAQ.cshtml"
    },

    /**
     * Format date giống Java DateTimeFormatter (M/d/yyyy).
     */
    formatDate(date: Date): string {
        const d = new Date(date);
        const month = d.getMonth() + 1;
        const day = d.getDate();
        const year = d.getFullYear();
        return `${month}/${day}/${year}`;
    },

    /**
     * Parse text ngày từ bảng "Depart Date" về Date.
     */
    parseDate(text: string): Date {
        const t = text.trim();
        const match = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (!match) {
            throw new Error(`Invalid date format: "${text}". Expected M/d/yyyy`);
        }
        const month = Number.parseInt(match[1], 10);
        const day = Number.parseInt(match[2], 10);
        const year = Number.parseInt(match[3], 10);
        const d = new Date(year, month - 1, day);
        d.setHours(0, 0, 0, 0);
        return d;
    }
};