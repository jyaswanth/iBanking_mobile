import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {ChevronRightIcon} from '../../components/Icons';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'DevScreens'>;

const ROUTES: Array<{label: string; route: keyof AppStackParamList; params?: any}> = [
  {label: 'MainTabs (Home / Search / Messages / Settings)', route: 'MainTabs'},
  {label: 'Accounts (Account & Card)', route: 'Accounts'},
  {label: 'Add card', route: 'AddCard'},
  {label: 'Card details', route: 'CardDetails', params: {cardId: 'card-1'}},
  {label: 'Beneficiary', route: 'Beneficiary'},
  {label: 'Add beneficiary', route: 'AddBeneficiary'},
  {label: 'Transfer', route: 'Transfer'},
  {label: 'Withdraw', route: 'Withdraw'},
  {label: 'Mobile prepaid', route: 'MobilePrepaid'},
  {label: 'Bills menu', route: 'BillsMenu'},
  {label: 'Bill code (Electric)', route: 'BillCode', params: {category: 'electric'}},
  {label: 'Bill code (Internet)', route: 'BillCode', params: {category: 'internet'}},
  {label: 'Payment history', route: 'PaymentHistory'},
  {label: 'Credit card', route: 'CreditCard'},
  {label: 'Save online menu', route: 'SaveOnlineMenu'},
  {label: 'Add deposit', route: 'AddDeposit'},
  {label: 'Choose card', route: 'ChooseCard'},
  {label: 'Deposit list', route: 'DepositList'},
  {label: 'Transaction report', route: 'TransactionReport'},
  {label: 'Branch', route: 'Branch'},
  {label: 'Interest rate', route: 'InterestRate'},
  {label: 'Exchange rate', route: 'ExchangeRate'},
  {label: 'Exchange', route: 'Exchange'},
  {label: 'Message thread', route: 'MessageThread', params: {threadId: 'msg-1'}},
  {label: 'Change password', route: 'ChangePassword'},
  {label: 'Language', route: 'Language'},
  {label: 'App information', route: 'AppInformation'},
];

export const DevScreensScreen: React.FC<Props> = ({navigation}) => {
  const signOut = useAppStore(s => s.signOut);

  return (
    <View style={styles.root}>
      <AppHeader title="Dev screens" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          onPress={signOut}
          style={[styles.row, shadows.card, styles.authRow]}>
          <Text style={styles.authText}>Sign out (Test Auth Stack: SignIn / SignUp / Forgot)</Text>
          <ChevronRightIcon size={18} color={colors.coral} />
        </TouchableOpacity>

        {ROUTES.map(item => (
          <TouchableOpacity
            key={item.label}
            onPress={() => navigation.navigate(item.route as any, item.params)}
            style={[styles.row, shadows.card]}>
            <Text style={styles.label}>{item.label}</Text>
            <ChevronRightIcon size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: 10,
    paddingBottom: spacing.xxl,
  },
  row: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authRow: {
    borderWidth: 1,
    borderColor: colors.coralSoft,
  },
  authText: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.coral,
    flex: 1,
    paddingRight: 8,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textPrimary,
    flex: 1,
    paddingRight: 8,
  },
});
