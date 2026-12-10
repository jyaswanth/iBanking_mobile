import AsyncStorage from '@react-native-async-storage/async-storage';
import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import {
  AccountItem,
  BeneficiaryItem,
  BillCategory,
  BillHistoryItem,
  CardItem,
  CreditCardPurchase,
  DepositItem,
  INITIAL_ACCOUNTS,
  INITIAL_BENEFICIARIES,
  INITIAL_BILL_HISTORY,
  INITIAL_CARDS,
  INITIAL_CREDIT_CARD_PURCHASES,
  INITIAL_DEPOSITS,
  INITIAL_MESSAGES,
  INITIAL_TRANSACTIONS,
  INITIAL_USER,
  MessageThread,
  TransactionItem,
  TransferType,
} from '../data/mockData';
import {SupportedLanguage} from '../data/i18n';
import {formatDateDMY} from '../utils/format';

export interface DraftState {
  transfer?: {
    sourceId: string;
    sourceLabel: string;
    transferType: TransferType;
    bankName?: string;
    branchName?: string;
    recipientName: string;
    recipientAccount: string;
    amount: number;
    fee: number;
    note: string;
    saveToDirectory: boolean;
  };
  withdraw?: {
    sourceId: string;
    sourceLabel: string;
    phoneNumber: string;
    amount: number;
  };
  prepaid?: {
    sourceId: string;
    sourceLabel: string;
    phoneNumber: string;
    amount: number;
    beneficiaryName?: string;
  };
  bill?: {
    category: BillCategory;
    company?: string;
    code: string;
    customerName: string;
    address: string;
    phone: string;
    fromDate: string;
    toDate: string;
    fee: number;
    tax: number;
    total: number;
  };
  creditCard?: {
    cardId: string;
    total: number;
  };
  deposit?: {
    sourceId: string;
    sourceLabel: string;
    termMonths: number;
    interestRate: number;
    amount: number;
  };
  exchange?: {
    fromCurrency: string;
    toCurrency: string;
    fromAmount: number;
    toAmount: number;
    rate: number;
  };
  beneficiary?: {
    group: TransferType;
    bankName?: string;
    branchName?: string;
    name: string;
    accountNumber: string;
  };
  selectedBeneficiaryFor?: 'transfer' | 'prepaid';
}

export interface ToastState {
  visible: boolean;
  message: string;
  type: 'info' | 'success' | 'error';
}

interface AppStore {
  isSignedIn: boolean;
  user: typeof INITIAL_USER;
  accounts: AccountItem[];
  cards: CardItem[];
  beneficiaries: BeneficiaryItem[];
  transactions: TransactionItem[];
  billHistory: BillHistoryItem[];
  deposits: DepositItem[];
  creditCardPurchases: CreditCardPurchase[];
  messages: MessageThread[];
  touchIdEnabled: boolean;
  language: SupportedLanguage;
  selectedLanguageLabel: string;
  draft: DraftState;
  toast: ToastState;

  // Actions
  signIn: () => void;
  signOut: () => void;
  setDraft: (partial: Partial<DraftState>) => void;
  clearDraft: (key?: keyof DraftState) => void;
  showToast: (message: string, type?: ToastState['type']) => void;
  hideToast: () => void;
  toggleTouchId: (enabled?: boolean) => void;
  setLanguage: (lang: SupportedLanguage, label: string) => void;
  addCard: (card: Omit<CardItem, 'id' | 'maskedNumber'>) => void;
  deleteCard: (cardId: string) => void;
  addBeneficiary: (item: Omit<BeneficiaryItem, 'id'>) => void;
  sendMessage: (threadId: string, text: string) => void;
  addOtpMessage: (code: string, contextLabel: string) => void;
  deductSourceBalance: (sourceId: string, amount: number) => void;
  completeTransfer: () => void;
  completeWithdraw: () => void;
  completePrepaid: () => void;
  completeBillPayment: (sourceId: string) => void;
  completeCreditCardPayment: (sourceId: string) => void;
  completeDeposit: () => void;
  completeExchange: () => void;
}

function deductFromAccountsAndCards(
  accounts: AccountItem[],
  cards: CardItem[],
  sourceId: string,
  amount: number,
): {accounts: AccountItem[]; cards: CardItem[]} {
  return {
    accounts: accounts.map(a => (a.id === sourceId ? {...a, balance: Math.max(0, Number((a.balance - amount).toFixed(2)))} : a)),
    cards: cards.map(c => (c.id === sourceId ? {...c, balance: Math.max(0, Number((c.balance - amount).toFixed(2)))} : c)),
  };
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      isSignedIn: false,
      user: INITIAL_USER,
      accounts: INITIAL_ACCOUNTS,
      cards: INITIAL_CARDS,
      beneficiaries: INITIAL_BENEFICIARIES,
      transactions: INITIAL_TRANSACTIONS,
      billHistory: INITIAL_BILL_HISTORY,
      deposits: INITIAL_DEPOSITS,
      creditCardPurchases: INITIAL_CREDIT_CARD_PURCHASES,
      messages: INITIAL_MESSAGES,
      touchIdEnabled: true,
      language: 'en',
      selectedLanguageLabel: 'English',
      draft: {},
      toast: {visible: false, message: '', type: 'info'},

      signIn: () => set({isSignedIn: true}),
      signOut: () => set({isSignedIn: false, draft: {}}),

      setDraft: partial => set(state => ({draft: {...state.draft, ...partial}})),
      clearDraft: key =>
        set(state => {
          if (!key) {
            return {draft: {}};
          }
          const next = {...state.draft};
          delete next[key];
          return {draft: next};
        }),

      showToast: (message, type = 'info') => set({toast: {visible: true, message, type}}),
      hideToast: () => set(state => ({toast: {...state.toast, visible: false}})),

      toggleTouchId: enabled =>
        set(state => ({
          touchIdEnabled: enabled !== undefined ? enabled : !state.touchIdEnabled,
        })),

      setLanguage: (language, selectedLanguageLabel) => set({language, selectedLanguageLabel}),

      addCard: card =>
        set(state => {
          const digits = card.cardNumber.replace(/\D/g, '');
          const first4 = digits.slice(0, 4) || '4756';
          const last4 = digits.slice(-4) || '0000';
          const newCard: CardItem = {
            ...card,
            id: `card-${Date.now()}`,
            maskedNumber: `${first4} •••• •••• ${last4}`,
          };
          return {cards: [...state.cards, newCard]};
        }),

      deleteCard: cardId =>
        set(state => ({
          cards: state.cards.filter(c => c.id !== cardId),
        })),

      addBeneficiary: item =>
        set(state => ({
          beneficiaries: [...state.beneficiaries, {...item, id: `ben-${Date.now()}`}],
        })),

      sendMessage: (threadId, text) =>
        set(state => ({
          messages: state.messages.map(t =>
            t.id === threadId
              ? {
                  ...t,
                  preview: text,
                  date: 'Today',
                  messages: [...t.messages, {id: `m-${Date.now()}`, sender: 'me', text}],
                }
              : t,
          ),
        })),

      addOtpMessage: (code, contextLabel) =>
        set(state => ({
          messages: state.messages.map(t =>
            t.id === 'msg-1'
              ? {
                  ...t,
                  preview: `CaBank OTP: ${code} for ${contextLabel}`,
                  date: 'Today',
                  messages: [
                    ...t.messages,
                    {
                      id: `m-${Date.now()}`,
                      sender: 'them',
                      dateLabel: 'Today',
                      text: `CaBank: ${code} is your verification code for ${contextLabel}. Expires in 10 minutes.`,
                    },
                  ],
                }
              : t,
          ),
        })),

      deductSourceBalance: (sourceId, amount) =>
        set(state => deductFromAccountsAndCards(state.accounts, state.cards, sourceId, amount)),

      completeTransfer: () => {
        const {draft, accounts, cards, beneficiaries, transactions} = get();
        const tDraft = draft.transfer;
        if (!tDraft) {
          return;
        }
        const totalDebit = tDraft.amount + tDraft.fee;
        const updatedBalances = deductFromAccountsAndCards(accounts, cards, tDraft.sourceId, totalDebit);

        let nextBeneficiaries = beneficiaries;
        if (tDraft.saveToDirectory && tDraft.recipientName && tDraft.recipientAccount) {
          const exists = beneficiaries.some(
            b => b.accountNumber.replace(/\s/g, '') === tDraft.recipientAccount.replace(/\s/g, ''),
          );
          if (!exists) {
            nextBeneficiaries = [
              ...beneficiaries,
              {
                id: `ben-${Date.now()}`,
                name: tDraft.recipientName,
                accountNumber: tDraft.recipientAccount,
                group: tDraft.transferType,
                bankName: tDraft.bankName,
                branchName: tDraft.branchName,
                avatarKey: 'push',
              },
            ];
          }
        }

        const newTx: TransactionItem = {
          id: `tx-${Date.now()}`,
          title: `Transfer to ${tDraft.recipientName}`,
          dateGroup: 'Today',
          amount: -totalDebit,
          status: 'Succeeded',
          iconType: 'transfer',
          timestamp: 'Just now',
        };

        set({
          ...updatedBalances,
          beneficiaries: nextBeneficiaries,
          transactions: [newTx, ...transactions],
          draft: {...draft, transfer: undefined},
        });
      },

      completeWithdraw: () => {
        const {draft, accounts, cards, transactions} = get();
        const wDraft = draft.withdraw;
        if (!wDraft) {
          return;
        }
        const updatedBalances = deductFromAccountsAndCards(accounts, cards, wDraft.sourceId, wDraft.amount);
        const newTx: TransactionItem = {
          id: `tx-${Date.now()}`,
          title: `Withdraw (${wDraft.phoneNumber})`,
          dateGroup: 'Today',
          amount: -wDraft.amount,
          status: 'Succeeded',
          iconType: 'withdraw',
          timestamp: 'Just now',
        };
        set({
          ...updatedBalances,
          transactions: [newTx, ...transactions],
          draft: {...draft, withdraw: undefined},
        });
      },

      completePrepaid: () => {
        const {draft, accounts, cards, transactions} = get();
        const pDraft = draft.prepaid;
        if (!pDraft) {
          return;
        }
        const updatedBalances = deductFromAccountsAndCards(accounts, cards, pDraft.sourceId, pDraft.amount);
        const newTx: TransactionItem = {
          id: `tx-${Date.now()}`,
          title: `Mobile Prepaid (${pDraft.phoneNumber})`,
          dateGroup: 'Today',
          amount: -pDraft.amount,
          status: 'Succeeded',
          iconType: 'prepaid',
          timestamp: 'Just now',
        };
        set({
          ...updatedBalances,
          transactions: [newTx, ...transactions],
          draft: {...draft, prepaid: undefined},
        });
      },

      completeBillPayment: sourceId => {
        const {draft, accounts, cards, transactions, billHistory} = get();
        const bDraft = draft.bill;
        if (!bDraft) {
          return;
        }
        const updatedBalances = deductFromAccountsAndCards(accounts, cards, sourceId, bDraft.total);
        const labelMap: Record<BillCategory, string> = {
          electric: 'Electric Bill',
          water: 'Water Bill',
          mobile: 'Mobile Bill',
          internet: 'Internet Bill',
        };
        const newTx: TransactionItem = {
          id: `tx-${Date.now()}`,
          title: labelMap[bDraft.category],
          dateGroup: 'Today',
          amount: -bDraft.total,
          status: 'Succeeded',
          iconType: bDraft.category === 'mobile' ? 'prepaid' : bDraft.category,
          timestamp: 'Just now',
        };
        const newBillRow: BillHistoryItem = {
          id: `bh-${Date.now()}`,
          category: bDraft.category,
          month: 'Current',
          date: formatDateDMY(),
          status: 'Succeeded',
          amount: bDraft.total,
          company: bDraft.company,
        };
        set({
          ...updatedBalances,
          transactions: [newTx, ...transactions],
          billHistory: [newBillRow, ...billHistory],
          draft: {...draft, bill: undefined},
        });
      },

      completeCreditCardPayment: sourceId => {
        const {draft, accounts, cards, transactions} = get();
        const ccDraft = draft.creditCard;
        if (!ccDraft) {
          return;
        }
        const updatedBalances = deductFromAccountsAndCards(accounts, cards, sourceId, ccDraft.total);
        const newTx: TransactionItem = {
          id: `tx-${Date.now()}`,
          title: 'Credit Card Payment',
          dateGroup: 'Today',
          amount: -ccDraft.total,
          status: 'Succeeded',
          iconType: 'credit',
          timestamp: 'Just now',
        };
        set({
          ...updatedBalances,
          creditCardPurchases: [],
          transactions: [newTx, ...transactions],
          draft: {...draft, creditCard: undefined},
        });
      },

      completeDeposit: () => {
        const {draft, accounts, cards, transactions, deposits} = get();
        const dDraft = draft.deposit;
        if (!dDraft) {
          return;
        }
        const updatedBalances = deductFromAccountsAndCards(accounts, cards, dDraft.sourceId, dDraft.amount);
        const now = new Date();
        const to = new Date(now);
        to.setMonth(to.getMonth() + dDraft.termMonths);
        const newDeposit: DepositItem = {
          id: `dep-${Date.now()}`,
          accountNumber: dDraft.sourceLabel,
          fromDate: formatDateDMY(now),
          toDate: formatDateDMY(to),
          termMonths: dDraft.termMonths,
          interestRate: dDraft.interestRate,
          amount: dDraft.amount,
        };
        const newTx: TransactionItem = {
          id: `tx-${Date.now()}`,
          title: `Save Online (${dDraft.termMonths}m)`,
          dateGroup: 'Today',
          amount: -dDraft.amount,
          status: 'Succeeded',
          iconType: 'save',
          timestamp: 'Just now',
        };
        set({
          ...updatedBalances,
          deposits: [newDeposit, ...deposits],
          transactions: [newTx, ...transactions],
          draft: {...draft, deposit: undefined},
        });
      },

      completeExchange: () => {
        const {draft, transactions} = get();
        const eDraft = draft.exchange;
        if (!eDraft) {
          return;
        }
        const newTx: TransactionItem = {
          id: `tx-${Date.now()}`,
          title: `Exchange ${eDraft.fromCurrency} → ${eDraft.toCurrency}`,
          dateGroup: 'Today',
          amount: -eDraft.fromAmount,
          status: 'Succeeded',
          iconType: 'transfer',
          timestamp: 'Just now',
        };
        set({
          transactions: [newTx, ...transactions],
          draft: {...draft, exchange: undefined},
        });
      },
    }),
    {
      name: 'ibanking-store-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        isSignedIn: state.isSignedIn,
        user: state.user,
        accounts: state.accounts,
        cards: state.cards,
        beneficiaries: state.beneficiaries,
        transactions: state.transactions,
        billHistory: state.billHistory,
        deposits: state.deposits,
        creditCardPurchases: state.creditCardPurchases,
        messages: state.messages,
        touchIdEnabled: state.touchIdEnabled,
        language: state.language,
        selectedLanguageLabel: state.selectedLanguageLabel,
      }),
    },
  ),
);
