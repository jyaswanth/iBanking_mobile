import React, {useMemo, useState} from 'react';
import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AmountInput, AppInput, DropdownField} from '../../components/AppInput';
import {BottomSheetPicker, PickerOption} from '../../components/BottomSheetPicker';
import {WalletCoinsIllustration} from '../../components/Illustrations';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {VerificationSection} from '../../components/VerificationSection';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'Withdraw'>;

const PRESET_AMOUNTS = [10, 50, 100, 150, 200];

export const WithdrawScreen: React.FC<Props> = ({navigation}) => {
  const accounts = useAppStore(s => s.accounts);
  const cards = useAppStore(s => s.cards);
  const setDraft = useAppStore(s => s.setDraft);
  const completeWithdraw = useAppStore(s => s.completeWithdraw);

  const [sourceId, setSourceId] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<number | 'other' | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [verified, setVerified] = useState(false);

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

  const amount =
    selectedPreset === 'other'
      ? Number(customAmount) || 0
      : typeof selectedPreset === 'number'
      ? selectedPreset
      : 0;

  const exceedsBalance = selectedSource ? amount > selectedSource.balance : false;
  const phoneValid = phone.replace(/\D/g, '').length >= 8;
  const isValid = !!selectedSource && phoneValid && amount > 0 && !exceedsBalance;

  const handleOpenVerify = () => {
    if (!isValid || !selectedSource) {
      return;
    }
    setDraft({
      withdraw: {
        sourceId: selectedSource.id,
        sourceLabel: selectedSource.label,
        phoneNumber: phone.trim(),
        amount,
      },
    });
    setVerified(false);
    setVerifyModalOpen(true);
  };

  const handleComplete = () => {
    setVerifyModalOpen(false);
    completeWithdraw();
    navigation.navigate('TransactionSuccess', {
      title: 'Successful withdrawal!',
      message:
        'You have successfully withdrawn money! Please check the balance in the card management section.',
    });
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Withdraw" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <View style={styles.illustrationWrap}>
          <WalletCoinsIllustration />
        </View>

        <DropdownField
          placeholder="Choose account/ card"
          value={selectedSource?.label}
          onPress={() => setPickerOpen(true)}
          helperText={
            selectedSource
              ? `Available balance: ${formatCurrency(selectedSource.balance, {decimals: 2})}`
              : undefined
          }
        />

        <AppInput
          value={phone}
          onChangeText={setPhone}
          placeholder="Phone number"
          keyboardType="phone-pad"
          error={phone.length > 0 && !phoneValid ? 'Enter at least 8 digits' : undefined}
        />

        <Text style={styles.sectionLabel}>Choose amount</Text>

        {selectedPreset === 'other' ? (
          <View>
            <AmountInput
              label=""
              value={customAmount}
              onChangeText={setCustomAmount}
              placeholder="Amount"
              error={exceedsBalance ? 'Amount exceeds available balance' : undefined}
            />
            <TouchableOpacity onPress={() => setSelectedPreset(null)} style={styles.backToPresets}>
              <Text style={styles.backToPresetsText}>Choose preset amounts</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.chipsGrid}>
            {PRESET_AMOUNTS.map(val => {
              const active = selectedPreset === val;
              return (
                <TouchableOpacity
                  key={val}
                  onPress={() => setSelectedPreset(val)}
                  activeOpacity={0.85}
                  style={[styles.amountChip, shadows.card, active && styles.amountChipActive]}>
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>${val}</Text>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity
              onPress={() => setSelectedPreset('other')}
              activeOpacity={0.85}
              style={[styles.amountChip, shadows.card]}>
              <Text style={styles.chipText}>Other</Text>
            </TouchableOpacity>
          </View>
        )}

        <AppButton
          title="Verify"
          onPress={handleOpenVerify}
          disabled={!isValid}
          style={styles.verifyBtn}
        />
      </KeyboardAvoidingWrapper>

      <BottomSheetPicker
        visible={pickerOpen}
        title="Choose account:"
        selectedId={sourceId}
        options={sourceOptions}
        onSelect={opt => setSourceId(opt.id)}
        onClose={() => setPickerOpen(false)}
      />

      <Modal visible={verifyModalOpen} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.verifySheet}>
            <Text style={styles.verifyTitle}>Verify withdrawal ({formatCurrency(amount)})</Text>
            <VerificationSection
              contextLabel={`withdrawal of ${formatCurrency(amount)}`}
              verified={verified}
              onVerified={() => setVerified(true)}
            />
            <AppButton
              title="Confirm"
              onPress={handleComplete}
              disabled={!verified}
              style={styles.modalConfirmBtn}
            />
            <TouchableOpacity onPress={() => setVerifyModalOpen(false)} style={styles.modalCancel}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingBottom: spacing.xxl,
  },
  illustrationWrap: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    marginTop: spacing.xs,
  },
  chipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    marginBottom: spacing.xl,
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
  backToPresets: {
    alignSelf: 'flex-end',
    marginBottom: spacing.lg,
  },
  backToPresetsText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.primary,
  },
  verifyBtn: {
    marginTop: spacing.sm,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  verifySheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    padding: spacing.xl,
  },
  verifyTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  modalConfirmBtn: {
    marginTop: spacing.md,
  },
  modalCancel: {
    alignSelf: 'center',
    paddingVertical: 12,
  },
  modalCancelText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
