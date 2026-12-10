import React, {useEffect, useMemo, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {DropdownField, OtpInput} from '../../components/AppInput';
import {BillReceiptCard} from '../../components/BillReceiptCard';
import {BottomSheetPicker, PickerOption} from '../../components/BottomSheetPicker';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {BillCategory} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, spacing} from '../../theme';
import {formatCurrency, generateOtp} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'PayBill'>;

const TITLES: Record<BillCategory, string> = {
  electric: 'Electric bill',
  water: 'Water bill',
  mobile: 'Mobile bill',
  internet: 'Internet bill',
};

const FEE_LABELS: Record<BillCategory, string> = {
  electric: 'Electric fee',
  water: 'Water fee',
  mobile: 'Mobile fee',
  internet: 'Internet fee',
};

export const PayBillScreen: React.FC<Props> = ({navigation, route}) => {
  const {category} = route.params;
  const draft = useAppStore(s => s.draft.bill);
  const accounts = useAppStore(s => s.accounts);
  const cards = useAppStore(s => s.cards);
  const showToast = useAppStore(s => s.showToast);
  const addOtpMessage = useAppStore(s => s.addOtpMessage);
  const completeBillPayment = useAppStore(s => s.completeBillPayment);

  const [sourceId, setSourceId] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [otpTyped, setOtpTyped] = useState('');
  const [expectedOtp, setExpectedOtp] = useState<string | null>(null);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!draft) {
      navigation.replace('BillCode', {category});
    }
  }, [draft, category, navigation]);

  const sourceOptions: PickerOption[] = useMemo(
    () => [
      ...accounts.map(a => ({
        id: a.id,
        label: a.number,
        subtitle: `${a.name} • Balance: ${formatCurrency(a.balance)}`,
      })),
      ...cards.map(c => ({
        id: c.id,
        label: c.maskedNumber,
        subtitle: `${c.label} • Balance: ${formatCurrency(c.balance, {decimals: 2})}`,
      })),
    ],
    [accounts, cards],
  );

  const selectedSource = useMemo(() => {
    const acc = accounts.find(a => a.id === sourceId);
    if (acc) {
      return {id: acc.id, label: acc.number, balance: acc.balance};
    }
    const card = cards.find(c => c.id === sourceId);
    if (card) {
      return {id: card.id, label: card.maskedNumber, balance: card.balance};
    }
    return null;
  }, [sourceId, accounts, cards]);

  if (!draft) {
    return null;
  }

  const handleRequestOtp = () => {
    const code = generateOtp(6);
    setExpectedOtp(code);
    setOtpError(undefined);
    addOtpMessage(code, `${TITLES[category]} (${formatCurrency(draft.total)})`);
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
  const enoughBalance = selectedSource ? selectedSource.balance >= draft.total : false;
  const isValid = !!selectedSource && enoughBalance && otpValid;

  const handlePay = () => {
    if (!isValid || !selectedSource) {
      return;
    }
    completeBillPayment(selectedSource.id);
    navigation.navigate('TransactionSuccess', {
      headerTitle: TITLES[category],
      title: 'Transaction successfully!',
      message: `You've paid your ${category} bill!`,
    });
  };

  return (
    <View style={styles.root}>
      <AppHeader title={TITLES[category]} onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <BillReceiptCard
          rows={[
            ...(draft.company ? [{label: 'Company', value: draft.company}] : []),
            {label: 'Name', value: draft.customerName},
            {label: 'Address', value: draft.address},
            {label: 'Phone number', value: draft.phone},
            {label: 'Code', value: draft.code},
            {label: 'From', value: draft.fromDate},
            {label: 'To', value: draft.toDate},
          ]}
          feeLabel={FEE_LABELS[category]}
          feeValue={formatCurrency(draft.fee)}
          taxValue={formatCurrency(draft.tax)}
          totalValue={formatCurrency(draft.total)}
        />

        <DropdownField
          placeholder="Choose account/ card"
          value={selectedSource?.label}
          onPress={() => setPickerOpen(true)}
          error={
            selectedSource && !enoughBalance ? 'Insufficient balance for this bill' : undefined
          }
        />

        <OtpInput
          value={otpTyped}
          onChangeText={handleOtpChange}
          onRequestOtp={handleRequestOtp}
          disabledGetOtp={!selectedSource}
          error={otpError}
        />

        <AppButton title="Pay the bill" onPress={handlePay} disabled={!isValid} style={styles.btn} />
      </KeyboardAvoidingWrapper>

      <BottomSheetPicker
        visible={pickerOpen}
        title="Choose account:"
        selectedId={sourceId}
        options={sourceOptions}
        onSelect={opt => setSourceId(opt.id)}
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
  btn: {
    marginTop: spacing.md,
  },
});
