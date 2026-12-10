import React, {useMemo, useState} from 'react';
import {Modal, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {BottomSheetPicker} from '../../components/BottomSheetPicker';
import {ChevronsUpDownIcon, SwapArrowsIcon} from '../../components/Icons';
import {ExchangeIllustration} from '../../components/Illustrations';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {VerificationSection} from '../../components/VerificationSection';
import {CURRENCIES} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'Exchange'>;

export const ExchangeScreen: React.FC<Props> = ({navigation}) => {
  const setDraft = useAppStore(s => s.setDraft);
  const completeExchange = useAppStore(s => s.completeExchange);

  const [fromCode, setFromCode] = useState('USD');
  const [toCode, setToCode] = useState('KRW');
  const [fromAmountText, setFromAmountText] = useState('');
  const [pickerTarget, setPickerTarget] = useState<'from' | 'to' | null>(null);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [verified, setVerified] = useState(false);

  const fromCurrency = useMemo(
    () => CURRENCIES.find(c => c.code === fromCode) ?? CURRENCIES[0],
    [fromCode],
  );
  const toCurrency = useMemo(
    () => CURRENCIES.find(c => c.code === toCode) ?? CURRENCIES[5],
    [toCode],
  );

  const rate = toCurrency.rateToUsd / fromCurrency.rateToUsd;
  const fromAmount = Number(fromAmountText) || 0;
  const toAmount = fromAmount > 0 ? Number((fromAmount * rate).toFixed(2)) : 0;

  const isValid = fromAmount > 0 && fromCode !== toCode;

  const handleSwap = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  const handleOpenVerify = () => {
    if (!isValid) {
      return;
    }
    setDraft({
      exchange: {
        fromCurrency: fromCode,
        toCurrency: toCode,
        fromAmount,
        toAmount,
        rate,
      },
    });
    setVerified(false);
    setVerifyModalOpen(true);
  };

  const handleComplete = () => {
    setVerifyModalOpen(false);
    completeExchange();
    navigation.navigate('TransactionSuccess', {
      title: 'Transaction successfully!',
      message: `You have successfully exchanged ${fromAmount} ${fromCode} to ${toAmount.toLocaleString()} ${toCode}!`,
    });
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Exchange" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <View style={styles.illustrationWrap}>
          <ExchangeIllustration />
        </View>

        <View style={[styles.card, shadows.card]}>
          <Text style={styles.label}>From</Text>
          <View style={styles.splitInput}>
            <TextInput
              value={fromAmountText}
              onChangeText={t => setFromAmountText(t.replace(/[^0-9.]/g, ''))}
              placeholder="Amount"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
              style={styles.amountInput}
            />
            <View style={styles.vDivider} />
            <TouchableOpacity onPress={() => setPickerTarget('from')} style={styles.currencyBtn}>
              <Text style={styles.currencyCode}>{fromCode}</Text>
              <ChevronsUpDownIcon size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={handleSwap} style={styles.swapBtn} activeOpacity={0.75}>
            <SwapArrowsIcon size={32} />
          </TouchableOpacity>

          <Text style={styles.label}>To</Text>
          <View style={styles.splitInput}>
            <Text style={[styles.amountReadonly, toAmount === 0 && styles.placeholder]}>
              {toAmount > 0 ? toAmount.toLocaleString() : 'Amount'}
            </Text>
            <View style={styles.vDivider} />
            <TouchableOpacity onPress={() => setPickerTarget('to')} style={styles.currencyBtn}>
              <Text style={styles.currencyCode}>{toCode}</Text>
              <ChevronsUpDownIcon size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.rateRow}>
            <Text style={styles.rateLabel}>Currency rate</Text>
            <Text style={styles.rateValue}>
              1 {fromCode} = {rate >= 10 ? rate.toFixed(0) : rate.toFixed(4)} {toCode}
            </Text>
          </View>

          <AppButton title="Exchange" onPress={handleOpenVerify} disabled={!isValid} />
        </View>
      </KeyboardAvoidingWrapper>

      <BottomSheetPicker
        visible={pickerTarget !== null}
        title="Select the currency"
        selectedId={pickerTarget === 'from' ? fromCode : toCode}
        options={CURRENCIES.map(c => ({id: c.code, label: `${c.code} (${c.name})`}))}
        onSelect={opt => {
          if (pickerTarget === 'from') {
            setFromCode(opt.id);
          } else if (pickerTarget === 'to') {
            setToCode(opt.id);
          }
        }}
        onClose={() => setPickerTarget(null)}
      />

      <Modal visible={verifyModalOpen} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.verifySheet}>
            <Text style={styles.verifyTitle}>
              Verify exchange ({fromAmount} {fromCode} → {toCode})
            </Text>
            <VerificationSection
              contextLabel={`currency exchange ${fromAmount} ${fromCode} to ${toCode}`}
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
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  illustrationWrap: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  splitInput: {
    height: 48,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  amountInput: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  amountReadonly: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textPrimary,
  },
  placeholder: {
    color: colors.textMuted,
    fontFamily: fonts.regular,
  },
  vDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.borderLight,
    marginHorizontal: 10,
  },
  currencyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  currencyCode: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
  },
  swapBtn: {
    alignSelf: 'center',
    marginVertical: spacing.md,
    padding: 4,
  },
  rateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  rateLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.primary,
  },
  rateValue: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textPrimary,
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
