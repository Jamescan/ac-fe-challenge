interface ContactsUsageData {
    current: number;
    limit: number;
    percentUsed: number;
}

interface EmailSendsUsageData {
    limit: number;
    percentUsed: number;
    remaining: number;
    resetDate: string;
}

export interface UsageData {
    contacts: ContactsUsageData;
    emailSends: EmailSendsUsageData;
}
