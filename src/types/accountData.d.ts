interface AccountNextTierData {
    contactLimit: number;
    emailSendLimit: number;
    name: string;
}

export interface AccountData {
    nextTier: AccountNextTierData;
    planName: string;
    planTier: string;
    upgradeable: boolean;
}
