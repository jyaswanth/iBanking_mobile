import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {BottomTabBar} from '../components/BottomTabBar';
import {AccountsScreen} from '../screens/accounts/AccountsScreen';
import {AddCardScreen} from '../screens/accounts/AddCardScreen';
import {CardDetailsScreen} from '../screens/accounts/CardDetailsScreen';
import {ForgotCodeScreen} from '../screens/auth/ForgotCodeScreen';
import {ForgotPhoneScreen} from '../screens/auth/ForgotPhoneScreen';
import {NewPasswordScreen} from '../screens/auth/NewPasswordScreen';
import {PasswordChangedScreen} from '../screens/auth/PasswordChangedScreen';
import {SignInScreen} from '../screens/auth/SignInScreen';
import {SignUpScreen} from '../screens/auth/SignUpScreen';
import {AddBeneficiaryScreen} from '../screens/beneficiary/AddBeneficiaryScreen';
import {BeneficiaryScreen} from '../screens/beneficiary/BeneficiaryScreen';
import {ConfirmBeneficiaryScreen} from '../screens/beneficiary/ConfirmBeneficiaryScreen';
import {BillCodeScreen} from '../screens/bills/BillCodeScreen';
import {BillDetailsScreen} from '../screens/bills/BillDetailsScreen';
import {BillsMenuScreen} from '../screens/bills/BillsMenuScreen';
import {PayBillScreen} from '../screens/bills/PayBillScreen';
import {PaymentHistoryScreen} from '../screens/bills/PaymentHistoryScreen';
import {TransactionSuccessScreen} from '../screens/common/TransactionSuccessScreen';
import {CreditCardScreen} from '../screens/creditCard/CreditCardScreen';
import {PayCreditCardScreen} from '../screens/creditCard/PayCreditCardScreen';
import {HomeScreen} from '../screens/home/HomeScreen';
import {MessagesScreen} from '../screens/messages/MessagesScreen';
import {MessageThreadScreen} from '../screens/messages/MessageThreadScreen';
import {ConfirmPrepaidScreen} from '../screens/prepaid/ConfirmPrepaidScreen';
import {MobilePrepaidScreen} from '../screens/prepaid/MobilePrepaidScreen';
import {TransactionReportScreen} from '../screens/report/TransactionReportScreen';
import {AddDepositScreen} from '../screens/saveOnline/AddDepositScreen';
import {ChooseCardScreen} from '../screens/saveOnline/ChooseCardScreen';
import {DepositListScreen} from '../screens/saveOnline/DepositListScreen';
import {SaveOnlineMenuScreen} from '../screens/saveOnline/SaveOnlineMenuScreen';
import {BranchScreen} from '../screens/search/BranchScreen';
import {ExchangeRateScreen} from '../screens/search/ExchangeRateScreen';
import {ExchangeScreen} from '../screens/search/ExchangeScreen';
import {InterestRateScreen} from '../screens/search/InterestRateScreen';
import {SearchMenuScreen} from '../screens/search/SearchMenuScreen';
import {AppInformationScreen} from '../screens/settings/AppInformationScreen';
import {ChangePasswordScreen} from '../screens/settings/ChangePasswordScreen';
import {DevScreensScreen} from '../screens/settings/DevScreensScreen';
import {LanguageScreen} from '../screens/settings/LanguageScreen';
import {SettingsScreen} from '../screens/settings/SettingsScreen';
import {ConfirmTransferScreen} from '../screens/transfer/ConfirmTransferScreen';
import {TransferScreen} from '../screens/transfer/TransferScreen';
import {WithdrawScreen} from '../screens/withdraw/WithdrawScreen';
import {useAppStore} from '../store/useAppStore';
import {AppStackParamList, AuthStackParamList, MainTabParamList} from './types';

const AuthStackNav = createNativeStackNavigator<AuthStackParamList>();
const MainTabsNav = createBottomTabNavigator<MainTabParamList>();
const AppStackNav = createNativeStackNavigator<AppStackParamList>();

const AuthStack: React.FC = () => (
  <AuthStackNav.Navigator screenOptions={{headerShown: false}}>
    <AuthStackNav.Screen name="SignIn" component={SignInScreen} />
    <AuthStackNav.Screen name="SignUp" component={SignUpScreen} />
    <AuthStackNav.Screen name="ForgotPhone" component={ForgotPhoneScreen} />
    <AuthStackNav.Screen name="ForgotCode" component={ForgotCodeScreen} />
    <AuthStackNav.Screen name="NewPassword" component={NewPasswordScreen} />
    <AuthStackNav.Screen name="PasswordChanged" component={PasswordChangedScreen} />
  </AuthStackNav.Navigator>
);

const MainTabs: React.FC = () => (
  <MainTabsNav.Navigator
    tabBar={props => <BottomTabBar {...props} />}
    screenOptions={{headerShown: false}}>
    <MainTabsNav.Screen name="Home" component={HomeScreen} />
    <MainTabsNav.Screen name="Search" component={SearchMenuScreen} />
    <MainTabsNav.Screen name="Messages" component={MessagesScreen} />
    <MainTabsNav.Screen name="Settings" component={SettingsScreen} />
  </MainTabsNav.Navigator>
);

const AppStack: React.FC = () => (
  <AppStackNav.Navigator screenOptions={{headerShown: false}}>
    <AppStackNav.Screen name="MainTabs" component={MainTabs} />
    <AppStackNav.Screen name="Accounts" component={AccountsScreen} />
    <AppStackNav.Screen name="AddCard" component={AddCardScreen} />
    <AppStackNav.Screen name="CardDetails" component={CardDetailsScreen} />
    <AppStackNav.Screen name="Beneficiary" component={BeneficiaryScreen} />
    <AppStackNav.Screen name="AddBeneficiary" component={AddBeneficiaryScreen} />
    <AppStackNav.Screen name="ConfirmBeneficiary" component={ConfirmBeneficiaryScreen} />
    <AppStackNav.Screen name="Transfer" component={TransferScreen} />
    <AppStackNav.Screen name="ConfirmTransfer" component={ConfirmTransferScreen} />
    <AppStackNav.Screen name="Withdraw" component={WithdrawScreen} />
    <AppStackNav.Screen name="MobilePrepaid" component={MobilePrepaidScreen} />
    <AppStackNav.Screen name="ConfirmPrepaid" component={ConfirmPrepaidScreen} />
    <AppStackNav.Screen name="BillsMenu" component={BillsMenuScreen} />
    <AppStackNav.Screen name="BillCode" component={BillCodeScreen} />
    <AppStackNav.Screen name="BillDetails" component={BillDetailsScreen} />
    <AppStackNav.Screen name="PayBill" component={PayBillScreen} />
    <AppStackNav.Screen name="PaymentHistory" component={PaymentHistoryScreen} />
    <AppStackNav.Screen name="CreditCard" component={CreditCardScreen} />
    <AppStackNav.Screen name="PayCreditCard" component={PayCreditCardScreen} />
    <AppStackNav.Screen name="SaveOnlineMenu" component={SaveOnlineMenuScreen} />
    <AppStackNav.Screen name="AddDeposit" component={AddDepositScreen} />
    <AppStackNav.Screen name="ChooseCard" component={ChooseCardScreen} />
    <AppStackNav.Screen name="DepositList" component={DepositListScreen} />
    <AppStackNav.Screen name="TransactionReport" component={TransactionReportScreen} />
    <AppStackNav.Screen name="Branch" component={BranchScreen} />
    <AppStackNav.Screen name="InterestRate" component={InterestRateScreen} />
    <AppStackNav.Screen name="ExchangeRate" component={ExchangeRateScreen} />
    <AppStackNav.Screen name="Exchange" component={ExchangeScreen} />
    <AppStackNav.Screen name="MessageThread" component={MessageThreadScreen} />
    <AppStackNav.Screen name="ChangePassword" component={ChangePasswordScreen} />
    <AppStackNav.Screen name="PasswordChanged" component={PasswordChangedScreen} />
    <AppStackNav.Screen name="Language" component={LanguageScreen} />
    <AppStackNav.Screen name="AppInformation" component={AppInformationScreen} />
    <AppStackNav.Screen name="DevScreens" component={DevScreensScreen} />
    <AppStackNav.Screen name="TransactionSuccess" component={TransactionSuccessScreen} />
  </AppStackNav.Navigator>
);

export const RootNavigator: React.FC = () => {
  const isSignedIn = useAppStore(s => s.isSignedIn);
  return isSignedIn ? <AppStack /> : <AuthStack />;
};
