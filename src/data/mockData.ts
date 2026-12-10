export type TransferType = 'card' | 'same_bank' | 'another_bank';
export type BillCategory = 'electric' | 'water' | 'mobile' | 'internet';

export interface AccountItem {
  id: string;
  name: string;
  number: string;
  balance: number;
  branch: string;
}

export interface CardItem {
  id: string;
  holderName: string;
  label: string;
  cardNumber: string;
  maskedNumber: string;
  balance: number;
  validFrom: string;
  goodThru: string;
  variant: 'visa' | 'mastercard';
}

export interface BeneficiaryItem {
  id: string;
  name: string;
  accountNumber: string;
  group: TransferType;
  bankName?: string;
  branchName?: string;
  avatarKey: 'push' | 'olivia' | 'alexander' | 'harper' | 'emma' | 'justin';
}

export interface TransactionItem {
  id: string;
  title: string;
  dateGroup: 'Today' | 'Yesterday';
  amount: number; // negative for debit, positive for credit
  status: 'Succeeded' | 'Failed';
  iconType: 'water' | 'electric' | 'internet' | 'transfer' | 'income' | 'withdraw' | 'prepaid' | 'credit' | 'save';
  timestamp: string;
}

export interface BillHistoryItem {
  id: string;
  category: BillCategory;
  month: string;
  date: string;
  status: 'Succeeded' | 'Failed';
  amount: number;
  company?: string;
}

export interface BillDetailMock {
  category: BillCategory;
  code: string;
  company?: string;
  customerName: string;
  address: string;
  phone: string;
  fromDate: string;
  toDate: string;
  fee: number;
  tax: number;
}

export interface DepositItem {
  id: string;
  accountNumber: string;
  fromDate: string;
  toDate: string;
  termMonths: number;
  interestRate: number;
  amount: number;
}

export interface DepositTermOption {
  id: string;
  months: number;
  rate: number;
  label: string;
}

export interface CreditCardPurchase {
  id: string;
  title: string;
  date: string;
  amount: number;
  iconType: 'camera' | 'tv' | 'headphones' | 'laptop';
}

export interface BankOption {
  id: string;
  name: string;
  branches: string[];
}

export interface CurrencyOption {
  code: string;
  name: string;
  symbol: string;
  rateToUsd: number; // 1 USD = rateToUsd units
  flagCode: string;
}

export interface BranchLocation {
  id: string;
  name: string;
  distanceLabel: string;
  distanceMeters: number;
  xPercent: number;
  yPercent: number;
}

export interface ChatMessage {
  id: string;
  sender: 'them' | 'me';
  text: string;
  dateLabel?: string;
}

export interface MessageThread {
  id: string;
  title: string;
  preview: string;
  date: string;
  iconType: 'bank' | 'account' | 'alert' | 'paypal' | 'withdraw';
  messages: ChatMessage[];
}

export const INITIAL_USER = {
  name: 'Push Puttichai',
  phone: '(+84) 0398829xxx',
  email: 'push.puttichai@cabank.com',
};

export const INITIAL_ACCOUNTS: AccountItem[] = [
  {id: 'acc-1', name: 'Account 1', number: '1900 8988 1234', balance: 20000, branch: 'New York'},
  {id: 'acc-2', name: 'Account 2', number: '8988 1234', balance: 12000, branch: 'New York'},
  {id: 'acc-3', name: 'Account 3', number: '1900 1234 2222', balance: 230000, branch: 'New York'},
];

export const INITIAL_CARDS: CardItem[] = [
  {
    id: 'card-1',
    holderName: 'Push Puttichai',
    label: 'Amazon Platinum',
    cardNumber: '4756 1122 3344 9018',
    maskedNumber: '4756 •••• •••• 9018',
    balance: 3469.52,
    validFrom: '10/15',
    goodThru: '10/20',
    variant: 'visa',
  },
  {
    id: 'card-2',
    holderName: 'Push Puttichai',
    label: 'CaBank Gold',
    cardNumber: '4756 5566 7788 1234',
    maskedNumber: '4756 •••• •••• 1234',
    balance: 10000.0,
    validFrom: '05/20',
    goodThru: '05/25',
    variant: 'mastercard',
  },
];

export const INITIAL_BENEFICIARIES: BeneficiaryItem[] = [
  {id: 'ben-1', name: 'Push', accountNumber: '12788980890', group: 'card', avatarKey: 'push'},
  {id: 'ben-2', name: 'Olivia', accountNumber: '0345976231', group: 'card', avatarKey: 'olivia'},
  {id: 'ben-3', name: 'Alexander', accountNumber: '12788980891', group: 'same_bank', avatarKey: 'alexander'},
  {id: 'ben-4', name: 'Harper', accountNumber: '0345976232', group: 'same_bank', avatarKey: 'harper'},
  {
    id: 'ben-5',
    name: 'Emma',
    accountNumber: '1235 6478 990',
    group: 'another_bank',
    bankName: 'Citibank',
    branchName: 'New York',
    avatarKey: 'emma',
  },
  {
    id: 'ben-6',
    name: 'Justin',
    accountNumber: '0987 6543 210',
    group: 'another_bank',
    bankName: 'US Bank',
    branchName: 'Los Angeles',
    avatarKey: 'justin',
  },
];

export const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'tx-1',
    title: 'Water Bill',
    dateGroup: 'Today',
    amount: -280,
    status: 'Failed',
    iconType: 'water',
    timestamp: 'Today, 09:09 AM',
  },
  {
    id: 'tx-2',
    title: 'Income: Salary Oct',
    dateGroup: 'Yesterday',
    amount: 1200,
    status: 'Succeeded',
    iconType: 'income',
    timestamp: 'Yesterday, 05:30 PM',
  },
  {
    id: 'tx-3',
    title: 'Electric Bill',
    dateGroup: 'Yesterday',
    amount: -480,
    status: 'Succeeded',
    iconType: 'electric',
    timestamp: 'Yesterday, 02:15 PM',
  },
  {
    id: 'tx-4',
    title: 'Income: Jane transfers',
    dateGroup: 'Yesterday',
    amount: 500,
    status: 'Succeeded',
    iconType: 'income',
    timestamp: 'Yesterday, 11:45 AM',
  },
  {
    id: 'tx-5',
    title: 'Internet Bill',
    dateGroup: 'Yesterday',
    amount: -100,
    status: 'Succeeded',
    iconType: 'internet',
    timestamp: 'Yesterday, 09:20 AM',
  },
];

export const INITIAL_BILL_HISTORY: BillHistoryItem[] = [
  {id: 'bh-1', category: 'electric', month: 'October', date: '30/10/2019', status: 'Failed', amount: 480},
  {id: 'bh-2', category: 'electric', month: 'September', date: '30/09/2019', status: 'Succeeded', amount: 480},
  {id: 'bh-3', category: 'electric', month: 'August', date: '30/08/2019', status: 'Succeeded', amount: 480},
  {id: 'bh-4', category: 'electric', month: 'July', date: '30/07/2019', status: 'Succeeded', amount: 480},
  {id: 'bh-5', category: 'water', month: 'October', date: '28/10/2019', status: 'Succeeded', amount: 280},
  {id: 'bh-6', category: 'water', month: 'September', date: '28/09/2019', status: 'Succeeded', amount: 260},
  {id: 'bh-7', category: 'mobile', month: 'October', date: '25/10/2019', status: 'Succeeded', amount: 45, company: 'Capi Telecom'},
  {id: 'bh-8', category: 'mobile', month: 'September', date: '25/09/2019', status: 'Succeeded', amount: 45, company: 'Capi Telecom'},
  {id: 'bh-9', category: 'internet', month: 'October', date: '30/10/2019', status: 'Failed', amount: 60, company: 'Capi Telecom'},
  {id: 'bh-10', category: 'internet', month: 'September', date: '30/09/2019', status: 'Succeeded', amount: 60, company: 'Capi Telecom'},
  {id: 'bh-11', category: 'internet', month: 'August', date: '30/08/2019', status: 'Succeeded', amount: 60, company: 'Capi Telecom'},
];

export const BILL_COMPANIES: Record<'mobile' | 'internet', string[]> = {
  internet: ['Capi Telecom', 'FPT Fiber', 'AT&T Internet', 'Verizon Fios'],
  mobile: ['Capi Telecom', 'T-Mobile', 'Verizon Wireless', 'Viettel Mobile'],
};

export const SAMPLE_BILLS: Record<BillCategory, BillDetailMock> = {
  electric: {
    category: 'electric',
    code: '#2343543',
    customerName: 'Jackson Maine',
    address: '403 East 4th Street, Santa Ana',
    phone: '+8424599721',
    fromDate: '01/10/2019',
    toDate: '01/11/2019',
    fee: 470,
    tax: 10,
  },
  water: {
    category: 'water',
    code: '#9988112',
    customerName: 'Jackson Maine',
    address: '403 East 4th Street, Santa Ana',
    phone: '+8424599721',
    fromDate: '01/10/2019',
    toDate: '01/11/2019',
    fee: 260,
    tax: 20,
  },
  mobile: {
    category: 'mobile',
    code: '#5544332',
    company: 'Capi Telecom',
    customerName: 'Push Puttichai',
    address: '1656 Union Street, New York',
    phone: '(+84) 0398829123',
    fromDate: '01/10/2019',
    toDate: '01/11/2019',
    fee: 40,
    tax: 5,
  },
  internet: {
    category: 'internet',
    code: '#2343543',
    company: 'Capi Telecom',
    customerName: 'Jackson Maine',
    address: '403 East 4th Street, Santa Ana',
    phone: '+8424599721',
    fromDate: '01/10/2019',
    toDate: '01/11/2019',
    fee: 50,
    tax: 10,
  },
};

export const INITIAL_CREDIT_CARD_PURCHASES: CreditCardPurchase[] = [
  {id: 'cc-1', title: 'Buy Camera', date: '02/11/2018', amount: 900, iconType: 'camera'},
  {id: 'cc-2', title: 'Buy Television', date: '02/11/2018', amount: 1200, iconType: 'tv'},
  {id: 'cc-3', title: 'Buy Headphones', date: '02/11/2018', amount: 450, iconType: 'headphones'},
  {id: 'cc-4', title: 'Buy Laptop Stand', date: '02/11/2018', amount: 550, iconType: 'laptop'},
];

export const INITIAL_DEPOSITS: DepositItem[] = [
  {id: 'dep-1', accountNumber: '1900 8988 5456', fromDate: '02/11/2019', toDate: '02/11/2020', termMonths: 12, interestRate: 5, amount: 5000},
  {id: 'dep-2', accountNumber: '1900 8112 5222', fromDate: '02/11/2019', toDate: '02/11/2020', termMonths: 12, interestRate: 5, amount: 8000},
  {id: 'dep-3', accountNumber: '4411 0000 1234', fromDate: '02/11/2019', toDate: '02/11/2020', termMonths: 12, interestRate: 5, amount: 12000},
];

export const DEPOSIT_TERMS: DepositTermOption[] = [
  {id: 'term-3', months: 3, rate: 4, label: '3 months (Interest rate 4%)'},
  {id: 'term-6', months: 6, rate: 4.5, label: '6 months (Interest rate 4.5%)'},
  {id: 'term-12', months: 12, rate: 5, label: '12 months (Interest rate 5%)'},
  {id: 'term-16', months: 16, rate: 5.5, label: '16 months (Interest rate 5.5%)'},
  {id: 'term-24', months: 24, rate: 6, label: '24 months (Interest rate 6%)'},
];

export const BANKS: BankOption[] = [
  {id: 'bank-1', name: 'Fifth Third', branches: ['New York', 'Chicago', 'Cincinnati']},
  {id: 'bank-2', name: 'Bank of the West', branches: ['San Francisco', 'Los Angeles', 'New York']},
  {id: 'bank-3', name: 'Wells Fargo', branches: ['New York', 'San Francisco', 'Austin']},
  {id: 'bank-4', name: 'JP Morgan Chase', branches: ['New York', 'Chicago', 'Miami']},
  {id: 'bank-5', name: 'US Bank', branches: ['New York', 'Los Angeles', 'Seattle']},
  {id: 'bank-6', name: 'HSBC Bank', branches: ['New York', 'London', 'Boston']},
  {id: 'bank-7', name: 'Citibank', branches: ['New York', 'Miami', 'San Diego']},
  {id: 'bank-8', name: 'American Express', branches: ['New York', 'Phoenix', 'Salt Lake City']},
];

export const CURRENCIES: CurrencyOption[] = [
  {code: 'USD', name: 'US Dollar', symbol: '$', rateToUsd: 1, flagCode: 'US'},
  {code: 'VND', name: 'Viet Nam Dong', symbol: '₫', rateToUsd: 24500, flagCode: 'VN'},
  {code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', rateToUsd: 7.82, flagCode: 'HK'},
  {code: 'TWD', name: 'Taiwan Dollar', symbol: 'NT$', rateToUsd: 31.5, flagCode: 'TW'},
  {code: 'JMD', name: 'Jamaica Dollar', symbol: 'J$', rateToUsd: 155.2, flagCode: 'JM'},
  {code: 'KRW', name: 'Korean Won', symbol: '₩', rateToUsd: 1122, flagCode: 'KR'},
  {code: 'EUR', name: 'Euro', symbol: '€', rateToUsd: 0.92, flagCode: 'FR'},
];

export const EXCHANGE_RATES_TABLE = [
  {id: 'er-1', country: 'Vietnam (VND)', buy: '24,350', sell: '24,650', flag: 'VN'},
  {id: 'er-2', country: 'Nicaragua (NIO)', buy: '36.40', sell: '36.95', flag: 'NI'},
  {id: 'er-3', country: 'South Korea (KRW)', buy: '1,115', sell: '1,130', flag: 'KR'},
  {id: 'er-4', country: 'Russia (RUB)', buy: '89.50', sell: '92.10', flag: 'RU'},
  {id: 'er-5', country: 'China (CNY)', buy: '7.18', sell: '7.26', flag: 'CN'},
  {id: 'er-6', country: 'Portugal (EUR)', buy: '0.91', sell: '0.94', flag: 'PT'},
  {id: 'er-7', country: 'France (EUR)', buy: '0.91', sell: '0.94', flag: 'FR'},
];

export const INTEREST_RATES_TABLE = [
  {id: 'ir-1', kind: 'Individual customers', deposit: '1m', rate: '4.00%'},
  {id: 'ir-2', kind: 'Corporate customers', deposit: '2m', rate: '4.25%'},
  {id: 'ir-3', kind: 'Individual customers', deposit: '3m', rate: '4.00%'},
  {id: 'ir-4', kind: 'Corporate customers', deposit: '6m', rate: '4.75%'},
  {id: 'ir-5', kind: 'Individual customers', deposit: '6m', rate: '4.50%'},
  {id: 'ir-6', kind: 'Corporate customers', deposit: '9m', rate: '5.20%'},
  {id: 'ir-7', kind: 'Individual customers', deposit: '12m', rate: '5.00%'},
  {id: 'ir-8', kind: 'Individual customers', deposit: '16m', rate: '5.50%'},
  {id: 'ir-9', kind: 'Corporate customers', deposit: '18m', rate: '5.80%'},
  {id: 'ir-10', kind: 'Individual customers', deposit: '24m', rate: '6.00%'},
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {id: 'br-1', name: 'Bank 1656 Union Street (Main)', distanceLabel: '30 m', distanceMeters: 30, xPercent: 48, yPercent: 52},
  {id: 'br-2', name: 'Bank 1656 Union Street', distanceLabel: '50 m', distanceMeters: 50, xPercent: 54, yPercent: 58},
  {id: 'br-3', name: 'Bank Rutherford', distanceLabel: '70 m', distanceMeters: 70, xPercent: 12, yPercent: 18},
  {id: 'br-4', name: 'Bank Secaucus', distanceLabel: '1.2 km', distanceMeters: 1200, xPercent: 68, yPercent: 34},
  {id: 'br-5', name: 'Bank 1657 Riverside Drive', distanceLabel: '5.3 km', distanceMeters: 5300, xPercent: 82, yPercent: 72},
];

export const INITIAL_MESSAGES: MessageThread[] = [
  {
    id: 'msg-1',
    title: 'Bank of America',
    preview: 'Bank of America: 256486 is the authorization code...',
    date: 'Today',
    iconType: 'bank',
    messages: [
      {
        id: 'm-1',
        sender: 'them',
        dateLabel: '8/10/2018',
        text: 'Did you attempt a transaction on debit card ending in 0000 at Merchant in NJ for $1,200? Reply YES or NO.',
      },
      {id: 'm-2', sender: 'me', text: 'Yes'},
      {
        id: 'm-3',
        sender: 'them',
        dateLabel: '8/10/2018',
        text: "Bank of America: 256486 is your authorization code which expires in 10 minutes. If you didn't request the code, call 18009898 for assistance.",
      },
      {id: 'm-4', sender: 'me', text: 'Thanks!'},
    ],
  },
  {
    id: 'msg-2',
    title: 'Account',
    preview: 'Your account is limited. Please follow...',
    date: '12/10',
    iconType: 'account',
    messages: [
      {id: 'm-5', sender: 'them', dateLabel: '12/10', text: 'Your account verification is complete. All transfer limits have been restored.'},
    ],
  },
  {
    id: 'msg-3',
    title: 'Alert',
    preview: 'Your statement is ready for you to...',
    date: '11/10',
    iconType: 'alert',
    messages: [
      {id: 'm-6', sender: 'them', dateLabel: '11/10', text: 'Your monthly CaBank statement for October is ready to view in Transaction report.'},
    ],
  },
  {
    id: 'msg-4',
    title: 'PayPal',
    preview: 'Your account has been linked. Ple...',
    date: '10/11',
    iconType: 'paypal',
    messages: [
      {id: 'm-7', sender: 'them', dateLabel: '10/11', text: 'Your CaBank Visa card ending in 9018 has been linked to PayPal.'},
    ],
  },
  {
    id: 'msg-5',
    title: 'Withdraw',
    preview: 'Dear customer, 2987456 is your co...',
    date: '10/12',
    iconType: 'withdraw',
    messages: [
      {id: 'm-8', sender: 'them', dateLabel: '10/12', text: 'Dear customer, 2987456 is your cardless withdrawal verification code.'},
    ],
  },
];

export const REPORT_CHART_MONTHS = [
  {month: 'Jan', income: 1800, expense: 900},
  {month: 'Feb', income: 2400, expense: 1300},
  {month: 'Mar', income: 3200, expense: 1900},
  {month: 'Apr', income: 2100, expense: 1100},
  {month: 'May', income: 2700, expense: 1400},
  {month: 'Jun', income: 2300, expense: 1200},
];
