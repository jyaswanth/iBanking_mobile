import {BillCategory} from '../data/mockData';

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  ForgotPhone: undefined;
  ForgotCode: {phone: string};
  NewPassword: {phone: string};
  PasswordChanged: {fromSettings?: boolean};
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Messages: undefined;
  Settings: undefined;
};

export type AppStackParamList = {
  MainTabs: undefined;
  Accounts: {initialTab?: 'account' | 'card'} | undefined;
  AddCard: {returnTo?: 'Accounts' | 'ChooseCard'} | undefined;
  CardDetails: {cardId: string};
  Beneficiary: {selectFor?: 'transfer' | 'prepaid'} | undefined;
  AddBeneficiary: undefined;
  ConfirmBeneficiary: undefined;
  Transfer: undefined;
  ConfirmTransfer: undefined;
  Withdraw: undefined;
  MobilePrepaid: undefined;
  ConfirmPrepaid: undefined;
  BillsMenu: undefined;
  BillCode: {category: BillCategory};
  BillDetails: {category: BillCategory};
  PayBill: {category: BillCategory};
  PaymentHistory: {initialCategory?: BillCategory} | undefined;
  CreditCard: undefined;
  PayCreditCard: undefined;
  SaveOnlineMenu: undefined;
  AddDeposit: undefined;
  ChooseCard: undefined;
  DepositList: undefined;
  TransactionReport: undefined;
  Branch: undefined;
  InterestRate: undefined;
  ExchangeRate: undefined;
  Exchange: undefined;
  MessageThread: {threadId: string};
  ChangePassword: undefined;
  PasswordChanged: {fromSettings?: boolean};
  Language: undefined;
  AppInformation: undefined;
  DevScreens: undefined;
  TransactionSuccess: {
    headerTitle?: string;
    title: string;
    message: string;
    highlightAmount?: string;
    highlightRecipient?: string;
  };
};
