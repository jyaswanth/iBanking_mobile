import React, {useMemo, useState} from 'react';
import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AppInput, DropdownField} from '../../components/AppInput';
import {BottomSheetPicker} from '../../components/BottomSheetPicker';
import {PiggyIllustration} from '../../components/Illustrations';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {VerificationSection} from '../../components/VerificationSection';
import {DEPOSIT_TERMS} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'AddDeposit'>;

export const AddDepositScreen: React.FC<Props> = ({navigation}) => {
  const cards = useAppStore(s => s.cards);
  const accounts = useAppStore(s => s.accounts);
  const draftDeposit = useAppStore(s => s.draft.deposit);
  const setDraft = useAppStore(s => s.setDraft);
  const completeDeposit = useAppStore(s => s.completeDeposit);

  const [termId, setTermId] = useState('');
  const [amountText, setAmountText] = useState('');
  const [termPickerOpen, setTermPickerOpen] = useState(false);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [verified, setVerified] = useState(false);

  const selectedSource = useMemo(() => {
    const id = draftDeposit?.sourceId;
    if (!id) {
      return null;
    }
    const card = cards.find(c => c.id === id);
    if (card) {
      return {id: card.id, label: `Card ${card.maskedNumber}`, balance: card.balance};
    }
    const acc = accounts.find(a => a.id === id);
    if (acc) {
      return {id: acc.id, label: `Account ${acc.number}`, balance: acc.balance};
    }
    return null;
  }, [draftDeposit?.sourceId, cards, accounts]);

  const selectedTerm = useMemo(
    () => DEPOSIT_TERMS.find(t => t.id === termId),
    [termId],
  );

  const amount = Number(amountText.replace(/[^0-9.]/g, '')) || 0;
  const belowMin = amountText.length > 0 && amount < 1000;
  const exceedsBalance = selectedSource ? amount > selectedSource.balance : false;
  const isValid =
    !!selectedSource &&
    !!selectedTerm &&
    amount >= 1000 &&
    !exceedsBalance;

  const handleOpenVerify = () => {
    if (!isValid || !selectedSource || !selectedTerm) {
      return;
    }
    setDraft({
      deposit: {
        sourceId: selectedSource.id,
        sourceLabel: selectedSource.label,
        termMonths: selectedTerm.months,
        interestRate: selectedTerm.rate,
        amount,
      },
    });
    setVerified(false);
    setVerifyModalOpen(true);
  };

  const handleComplete = () => {
    setVerifyModalOpen(false);
    completeDeposit();
    navigation.navigate('TransactionSuccess', {
      title: 'Save online successfully!',
      message: 'Congratulations! You have saved money online successfully!',
    });
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Add" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <View style={styles.illustrationWrap}>
          <PiggyIllustration />
        </View>

        <View style={[styles.card, shadows.card]}>
          <DropdownField
            placeholder="Choose account/ card"
            value={selectedSource?.label}
            onPress={() => navigation.navigate('ChooseCard')}
            helperText={
              selectedSource
                ? `Available balance: ${formatCurrency(selectedSource.balance, {decimals: 2})}`
                : undefined
            }
          />

          <DropdownField
            placeholder="Choose time deposit"
            value={selectedTerm ? `${selectedTerm.months} months` : undefined}
            onPress={() => setTermPickerOpen(true)}
            helperText={
              selectedTerm
                ? `Interest rate ${selectedTerm.rate}% / ${selectedTerm.months} months`
                : undefined
            }
          />

          <AppInput
            value={amountText}
            onChangeText={t => setAmountText(t.replace(/[^0-9.]/g, ''))}
            placeholder="Amount (At least $1000)"
            keyboardType="numeric"
            error={
              belowMin
                ? 'Minimum deposit is $1,000'
                : exceedsBalance
                ? 'Amount exceeds available balance'
                : undefined
            }
          />

          <AppButton title="Verify" onPress={handleOpenVerify} disabled={!isValid} />
        </View>
      </KeyboardAvoidingWrapper>

      <BottomSheetPicker
        visible={termPickerOpen}
        title="Choose time deposit"
        selectedId={termId}
        options={DEPOSIT_TERMS.map(t => ({id: t.id, label: t.label}))}
        onSelect={opt => setTermId(opt.id)}
        onClose={() => setTermPickerOpen(false)}
      />

      <Modal visible={verifyModalOpen} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.verifySheet}>
            <Text style={styles.verifyTitle}>
              Verify deposit ({formatCurrency(amount)})
            </Text>
            <VerificationSection
              contextLabel={`save online deposit of ${formatCurrency(amount)}`}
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
