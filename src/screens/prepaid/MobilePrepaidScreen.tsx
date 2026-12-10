import React, {useEffect, useMemo, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AppInput, DropdownField} from '../../components/AppInput';
import {BeneficiaryChipRow} from '../../components/BeneficiaryComponents';
import {BottomSheetPicker, PickerOption} from '../../components/BottomSheetPicker';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {BeneficiaryItem} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'MobilePrepaid'>;

const AMOUNTS = [10, 20, 30];

export const MobilePrepaidScreen: React.FC<Props> = ({navigation}) => {
  const accounts = useAppStore(s => s.accounts);
  const cards = useAppStore(s => s.cards);
  const beneficiaries = useAppStore(s => s.beneficiaries);
  const draftPrepaid = useAppStore(s => s.draft.prepaid);
  const setDraft = useAppStore(s => s.setDraft);

  const [sourceId, setSourceId] = useState(draftPrepaid?.sourceId ?? '');
  const [selectedBenId, setSelectedBenId] = useState<string | undefined>(undefined);
  const [phone, setPhone] = useState(draftPrepaid?.phoneNumber ?? '');
  const [amount, setAmount] = useState<number>(draftPrepaid?.amount ?? 0);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    if (draftPrepaid?.phoneNumber) {
      setPhone(draftPrepaid.phoneNumber);
    }
  }, [draftPrepaid?.phoneNumber]);

  const sourceOptions: PickerOption[] = useMemo(
    () => [
      ...cards.map(c => ({
        id: c.id,
        label: `VISA ${c.maskedNumber}`,
        subtitle: `Balance: ${formatCurrency(c.balance, {decimals: 2})}`,
      })),
      ...accounts.map(a => ({
        id: a.id,
        label: `${a.name} (${a.number})`,
        subtitle: `Balance: ${formatCurrency(a.balance)}`,
      })),
    ],
    [cards, accounts],
  );

  const selectedSource = useMemo(() => {
    const card = cards.find(c => c.id === sourceId);
    if (card) {
      return {id: card.id, label: `VISA ${card.maskedNumber}`, balance: card.balance};
    }
    const acc = accounts.find(a => a.id === sourceId);
    if (acc) {
      return {id: acc.id, label: `${acc.name} (${acc.number})`, balance: acc.balance};
    }
    return null;
  }, [sourceId, cards, accounts]);

  const phoneValid = phone.replace(/\D/g, '').length >= 8;
  const isValid =
    !!selectedSource &&
    phoneValid &&
    amount > 0 &&
    amount <= selectedSource.balance;

  const handleSelectChip = (ben: BeneficiaryItem) => {
    setSelectedBenId(ben.id);
    setPhone(ben.accountNumber);
  };

  const handleConfirm = () => {
    if (!isValid || !selectedSource) {
      return;
    }
    setDraft({
      prepaid: {
        sourceId: selectedSource.id,
        sourceLabel: selectedSource.label,
        phoneNumber: phone.trim(),
        amount,
      },
    });
    navigation.navigate('ConfirmPrepaid');
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Mobile prepaid" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <DropdownField
          placeholder="Choose account / card"
          value={selectedSource?.label}
          onPress={() => setPickerOpen(true)}
          helperText={
            selectedSource
              ? `Available balance: ${formatCurrency(selectedSource.balance, {decimals: 2})}`
              : undefined
          }
        />

        <View style={styles.dirHeader}>
          <Text style={styles.label}>Directory</Text>
          <TouchableOpacity
            onPress={() => {
              setDraft({
                prepaid: {
                  sourceId,
                  sourceLabel: selectedSource?.label ?? '',
                  phoneNumber: phone,
                  amount: amount || 10,
                },
              });
              navigation.navigate('Beneficiary', {selectFor: 'prepaid'});
            }}>
            <Text style={styles.findLink}>Find beneficiary</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chipsWrap}>
          <BeneficiaryChipRow
            beneficiaries={beneficiaries}
            selectedId={selectedBenId}
            onSelect={handleSelectChip}
            onAddNew={() => navigation.navigate('AddBeneficiary')}
          />
        </View>

        <AppInput
          label="Phone number"
          value={phone}
          onChangeText={setPhone}
          placeholder="Phone number"
          keyboardType="phone-pad"
          error={phone.length > 0 && !phoneValid ? 'Enter at least 8 digits' : undefined}
        />

        <Text style={styles.label}>Choose amount</Text>
        <View style={styles.amountRow}>
          {AMOUNTS.map(val => {
            const active = amount === val;
            return (
              <TouchableOpacity
                key={val}
                onPress={() => setAmount(val)}
                activeOpacity={0.85}
                style={[styles.amountChip, shadows.card, active && styles.amountChipActive]}>
                <Text style={[styles.chipText, active && styles.chipTextActive]}>${val}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <AppButton title="Confirm" onPress={handleConfirm} disabled={!isValid} />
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
    backgroundColor: colors.white,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  dirHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  findLink: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  chipsWrap: {
    marginBottom: spacing.lg,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xxl,
  },
  amountChip: {
    width: '30.5%',
    height: 60,
    borderRadius: radii.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amountChipActive: {
    backgroundColor: colors.primary,
  },
  chipText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.white,
  },
});
