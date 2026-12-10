import React, {useEffect, useMemo, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {DropdownField, OtpInput} from '../../components/AppInput';
import {BottomSheetPicker, PickerOption} from '../../components/BottomSheetPicker';
import {
  CreditCardShortcutIcon,
  PrepaidShortcutIcon,
  TransferShortcutIcon,
  WalletIcon,
} from '../../components/Icons';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {CreditCardPurchase} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {formatCurrency, generateOtp} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'PayCreditCard'>;

const ICON_BG: Record<CreditCardPurchase['iconType'], string> = {
  camera: colors.primary,
  tv: colors.coral,
  headphones: colors.blue,
  laptop: colors.orange,
};

export const PayCreditCardScreen: React.FC<Props> = ({navigation}) => {
  const draft = useAppStore(s => s.draft.creditCard);
  const purchases = useAppStore(s => s.creditCardPurchases);
  const accounts = useAppStore(s => s.accounts);
  const showToast = useAppStore(s => s.showToast);
  const addOtpMessage = useAppStore(s => s.addOtpMessage);
  const completeCreditCardPayment = useAppStore(s => s.completeCreditCardPayment);

  const [accountId, setAccountId] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [otpTyped, setOtpTyped] = useState('');
  const [expectedOtp, setExpectedOtp] = useState<string | null>(null);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!draft) {
      navigation.replace('CreditCard');
    }
  }, [draft, navigation]);

  const accountOptions: PickerOption[] = useMemo(
    () =>
      accounts.map(a => ({
        id: a.id,
        label: a.number,
        subtitle: `${a.name} • Balance: ${formatCurrency(a.balance)}`,
      })),
    [accounts],
  );

  const selectedAccount = useMemo(
    () => accounts.find(a => a.id === accountId),
    [accounts, accountId],
  );

  if (!draft) {
    return null;
  }

  const renderPurchaseIcon = (type: CreditCardPurchase['iconType']) => {
    switch (type) {
      case 'camera':
        return <WalletIcon size={20} color={colors.white} />;
      case 'tv':
        return <CreditCardShortcutIcon size={20} color={colors.white} />;
      case 'headphones':
        return <PrepaidShortcutIcon size={20} color={colors.white} />;
      case 'laptop':
        return <TransferShortcutIcon size={20} color={colors.white} />;
    }
  };

  const handleRequestOtp = () => {
    const code = generateOtp(6);
    setExpectedOtp(code);
    setOtpError(undefined);
    addOtpMessage(code, `Credit Card Payment (${formatCurrency(draft.total)})`);
    showToast(`Your OTP code is ${code}`, 'info');
  };

  const handleOtpChange = (val: string) => {
    setOtpTyped(val);
    if (val.length === 6 && expectedOtp && val !== expectedOtp) {
      setOtpError('Invalid OTP code');
    } else {
      setOtpError(undefined);
    }
  };

  const otpValid = !!expectedOtp && otpTyped === expectedOtp;
  const enoughBalance = selectedAccount ? selectedAccount.balance >= draft.total : false;
  const isValid = !!selectedAccount && enoughBalance && otpValid;

  const handlePay = () => {
    if (!isValid || !selectedAccount) {
      return;
    }
    completeCreditCardPayment(selectedAccount.id);
    navigation.navigate('TransactionSuccess', {
      title: 'Transaction successfully!',
      message: 'You have successfully paid your credit card!',
    });
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Credit card" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <View style={[styles.listCard, shadows.card]}>
          {purchases.map((item, idx) => (
            <View
              key={item.id}
              style={[styles.row, idx < purchases.length - 1 && styles.rowDivider]}>
              <View style={[styles.iconBox, {backgroundColor: ICON_BG[item.iconType]}]}>
                {renderPurchaseIcon(item.iconType)}
              </View>
              <View style={styles.info}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemDate}>{item.date}</Text>
              </View>
              <Text style={styles.itemAmount}>- {formatCurrency(item.amount)}</Text>
            </View>
          ))}
          <View style={styles.dashedDivider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.totalValue}>-{formatCurrency(draft.total)}</Text>
          </View>
        </View>

        <DropdownField
          placeholder="Choose account/ card"
          value={selectedAccount?.number}
          onPress={() => setPickerOpen(true)}
          error={
            selectedAccount && !enoughBalance ? 'Insufficient account balance' : undefined
          }
        />

        <OtpInput
          value={otpTyped}
          onChangeText={handleOtpChange}
          onRequestOtp={handleRequestOtp}
          disabledGetOtp={!selectedAccount}
          error={otpError}
        />

        <AppButton title="Pay" onPress={handlePay} disabled={!isValid} style={styles.btn} />
      </KeyboardAvoidingWrapper>

      <BottomSheetPicker
        visible={pickerOpen}
        title="Choose account:"
        selectedId={accountId}
        options={accountOptions}
        onSelect={opt => setAccountId(opt.id)}
        onClose={() => setPickerOpen(false)}
      />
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
    paddingBottom: spacing.xxl,
  },
  listCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  itemTitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
  },
  itemDate: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  itemAmount: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.coral,
  },
  dashedDivider: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borderLight,
    marginVertical: spacing.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  totalValue: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.coral,
  },
  btn: {
    marginTop: spacing.md,
  },
});
