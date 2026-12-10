export type SupportedLanguage = 'en' | 'vi';

export const LANGUAGES = [
  {code: 'vi' as const, label: 'Vietnamese', flag: 'VN', supported: true},
  {code: 'fr' as const, label: 'French', flag: 'FR', supported: false},
  {code: 'en' as const, label: 'English', flag: 'GB', supported: true},
  {code: 'ja' as const, label: 'Japanese', flag: 'JP', supported: false},
  {code: 'pt' as const, label: 'Portuguese', flag: 'PT', supported: false},
  {code: 'zh' as const, label: 'Chinese', flag: 'CN', supported: false},
  {code: 'ko' as const, label: 'Korean', flag: 'KR', supported: false},
  {code: 'es' as const, label: 'Spanish', flag: 'NI', supported: false},
  {code: 'ru' as const, label: 'Russian', flag: 'RU', supported: false},
];

const translations: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    tabHome: 'Home',
    tabSearch: 'Search',
    tabMessage: 'Message',
    tabSetting: 'Setting',
    hiUser: 'Hi, Push Puttichai',
    accountAndCard: 'Account\nand Card',
    transfer: 'Transfer',
    withdraw: 'Withdraw',
    mobilePrepaid: 'Mobile\nprepaid',
    payTheBill: 'Pay the\nbill',
    saveOnline: 'Save\nonline',
    creditCard: 'Credit\ncard',
    transactionReport: 'Transaction\nreport',
    beneficiary: 'Beneficiary',
    settingsTitle: 'Setting',
    password: 'Password',
    touchId: 'Touch ID',
    languages: 'Languages',
    appInformation: 'App information',
    customerCare: 'Customer care',
    devScreens: 'Dev screens',
    signOut: 'Sign out',
  },
  vi: {
    tabHome: 'Trang chủ',
    tabSearch: 'Tìm kiếm',
    tabMessage: 'Tin nhắn',
    tabSetting: 'Cài đặt',
    hiUser: 'Xin chào, Push Puttichai',
    accountAndCard: 'Tài khoản\nvà Thẻ',
    transfer: 'Chuyển tiền',
    withdraw: 'Rút tiền',
    mobilePrepaid: 'Nạp tiền\nđiện thoại',
    payTheBill: 'Thanh toán\nhóa đơn',
    saveOnline: 'Tiết kiệm\ntrực tuyến',
    creditCard: 'Thẻ\ntín dụng',
    transactionReport: 'Báo cáo\ngiao dịch',
    beneficiary: 'Người\nthụ hưởng',
    settingsTitle: 'Cài đặt',
    password: 'Mật khẩu',
    touchId: 'Vân tay (Touch ID)',
    languages: 'Ngôn ngữ',
    appInformation: 'Thông tin ứng dụng',
    customerCare: 'Chăm sóc khách hàng',
    devScreens: 'Màn hình kiểm thử',
    signOut: 'Đăng xuất',
  },
};

export function t(lang: SupportedLanguage, key: string): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}
