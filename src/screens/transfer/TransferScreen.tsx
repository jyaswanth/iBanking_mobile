import React, {useEffect, useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AmountInput, AppInput, DropdownField} from '../../components/AppInput';
import {BeneficiaryChipRow} from '../../components/BeneficiaryComponents';
import {BottomSheetPicker, PickerOption} from '../../components/BottomSheetPicker';
import {BankIcon, CheckIcon, CreditCardShortcutIcon, WalletIcon} from '../../components/Icons';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {BANKS, BeneficiaryItem, TransferType} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'Transfer'>;

export const TransferScreen: React.FC<Props> = ({navigation}) => {
  const accounts = useAppStore(s => s.accounts);
  const cards = useAppStore(s => s.cards);
  const beneficiaries = useAppStore(s => s.beneficiaries);
  const draftTransfer = useAppStore(s => s.draft.transfer);
  const setDraft = useAppStore(s => s.setDraft);

  const [sourceId, setSourceId] = useState(draftTransfer?.sourceId ?? '');
  const [transferType, setTransferType] = useState<TransferType>(
    draftTransfer?.transferType ?? 'card',
  );
  const [bankId, setBankId] = useState('');
  const [bankName, setBankName] = useState(draftTransfer?.bankName ?? '');
  const [branchName, setBranchName] = useState(draftTransfer?.branchName ?? '');
  const [selectedBenId, setSelectedBenId] = useState<string | undefined>(undefined);
  const [recipientName, setRecipientName] = useState(draftTransfer?.recipientName ?? '');
  const [recipientAccount, setRecipientAccount] = useState(draftTransfer?.recipientAccount ?? '');
  const [amountText, setAmountText] = useState(
    draftTransfer?.amount ? String(draftTransfer.amount) : '',
  );
  const [note, setNote] = useState(draftTransfer?.note ?? '');
  const [saveToDirectory, setSaveToDirectory] = useState(draftTransfer?.saveToDirectory ?? false);

  const [accountPickerOpen, setAccountPickerOpen] = useState(false);
  const [bankPickerOpen, setBankPickerOpen] = useState(false);
  const [branchPickerOpen, setBranchPickerOpen] = useState(false);

  // Sync when returning from Beneficiary (select mode)
  useEffect(() => {
    if (draftTransfer?.recipientName) {
      setTransferType(draftTransfer.transferType);
      setRecipientName(draftTransfer.recipientName);
      setRecipientAccount(draftTransfer.recipientAccount);
      if (draftTransfer.bankName) {
        setBankName(draftTransfer.bankName);
      }
      if (draftTransfer.branchName) {
        setBranchName(draftTransfer.branchName);
      }
    }
  }, [
    draftTransfer?.transferType,
    draftTransfer?.recipientName,
    draftTransfer?.recipientAccount,
    draftTransfer?.bankName,
    draftTransfer?.branchName,
  ]);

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
      return {id: acc.id, label: `Account ${acc.number}`, balance: acc.balance};
    }
    return null;
  }, [sourceId, cards, accounts]);

  const selectedBank = useMemo(() => BANKS.find(b => b.id === bankId || b.name === bankName), [bankId, bankName]);
  const branchOptions: PickerOption[] = useMemo(
    () => (selectedBank?.branches ?? ['New York', 'Los Angeles', 'Chicago']).map(b => ({id: b, label: b})),
    [selectedBank],
  );

  const isAnotherBank = transferType === 'another_bank';
  const fee = isAnotherBank ? 10 : 0;
  const amount = Number(amountText) || 0;
  const exceedsBalance = selectedSource ? amount + fee > selectedSource.balance : false;

  const isValid =
    !!selectedSource &&
    recipientName.trim().length >= 2 &&
    recipientAccount.replace(/\s/g, '').length >= 6 &&
    amount > 0 &&
    !exceedsBalance &&
    (!isAnotherBank || (bankName.length > 0 && branchName.length > 0));

  const handleSelectChip = (ben: BeneficiaryItem) => {
    setSelectedBenId(ben.id);
    setTransferType(ben.group);
    setRecipientName(ben.name);
    setRecipientAccount(ben.accountNumber);
    setBankName(ben.bankName ?? '');
    setBranchName(ben.branchName ?? '');
  };

  const handleConfirm = () => {
    if (!isValid || !selectedSource) {
      return;
    }
    setDraft({
      transfer: {
        sourceId: selectedSource.id,
        sourceLabel: selectedSource.label,
        transferType,
        bankName: isAnotherBank ? bankName : undefined,
        branchName: isAnotherBank ? branchName : undefined,
        recipientName: recipientName.trim(),
        recipientAccount: recipientAccount.trim(),
        amount,
        fee,
        note: note.trim() || `From ${useAppStore.getState().user.name}`,
        saveToDirectory,
      },
    });
    navigation.navigate('ConfirmTransfer');
  };

  const tiles: Array<{id: TransferType; label: string; activeColor: string}> = [
    {id: 'card', label: 'Transfer via\ncard number', activeColor: colors.primary},
    {id: 'same_bank', label: 'Transfer to\nthe same bank', activeColor: colors.primary},
    {id: 'another_bank', label: 'Transfer to\nanother bank', activeColor: colors.orange},
  ];

  return (
    <View style={styles.root}>
      <AppHeader title="Transfer" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionPad}>
          <DropdownField
            label="Choose account / card"
            placeholder="Choose account / card"
            value={selectedSource?.label}
            upDown
            onPress={() => setAccountPickerOpen(true)}
            helperText={
              selectedSource
                ? `Available balance: ${formatCurrency(selectedSource.balance, {decimals: 2})}`
                : undefined
            }
          />
        </View>

        <Text style={[styles.sectionTitle, styles.sectionPad]}>Choose transaction</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tileRow}>
          {tiles.map(t => {
            const active = transferType === t.id;
            return (
              <TouchableOpacity
                key={t.id}
                onPress={() => setTransferType(t.id)}
                activeOpacity={0.85}
                style={[styles.typeTile, {backgroundColor: active ? t.activeColor : '#E0E0E0'}]}>
                {t.id === 'another_bank' ? (
                  <BankIcon size={24} color={colors.white} />
                ) : t.id === 'same_bank' ? (
                  <WalletIcon size={24} color={colors.white} />
                ) : (
                  <CreditCardShortcutIcon size={24} color={colors.white} />
                )}
                <Text style={styles.typeTileText}>{t.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={[styles.benHeaderRow, styles.sectionPad]}>
          <Text style={styles.sectionTitle}>Choose beneficiary</Text>
          <TouchableOpacity
            onPress={() => {
              setDraft({
                transfer: {
                  sourceId,
                  sourceLabel: selectedSource?.label ?? '',
                  transferType,
                  bankName,
                  branchName,
                  recipientName,
                  recipientAccount,
                  amount,
                  fee,
                  note,
                  saveToDirectory,
                },
              });
              navigation.navigate('Beneficiary', {selectFor: 'transfer'});
            }}>
            <Text style={styles.findBenLink}>Find beneficiary</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chipRowWrap}>
          <BeneficiaryChipRow
            beneficiaries={beneficiaries}
            selectedId={selectedBenId}
            onSelect={handleSelectChip}
            onAddNew={() => navigation.navigate('AddBeneficiary')}
          />
        </View>

        <View style={[styles.formCard, shadows.card]}>
          {isAnotherBank && (
            <>
              <DropdownField
                label="Choose bank"
                placeholder="Choose bank"
                value={bankName}
                onPress={() => setBankPickerOpen(true)}
              />
              <DropdownField
                label="Choose branch"
                placeholder="Choose branch"
                value={branchName}
                onPress={() => setBranchPickerOpen(true)}
              />
            </>
          )}

          <AppInput
            label="Name"
            value={recipientName}
            onChangeText={setRecipientName}
            placeholder="Name"
          />

          <AppInput
            label="Card number"
            value={recipientAccount}
            onChangeText={setRecipientAccount}
            placeholder="Card number"
            keyboardType="number-pad"
          />

          <AmountInput
            label="Amount"
            value={amountText}
            onChangeText={setAmountText}
            placeholder="Amount"
            error={
              exceedsBalance
                ? `Insufficient balance (total with $${fee} fee exceeds available balance)`
                : undefined
            }
          />

          <AppInput
            label="Note"
            value={note}
            onChangeText={setNote}
            placeholder="Content / Note"
          />

          <TouchableOpacity
            onPress={() => setSaveToDirectory(s => !s)}
            activeOpacity={0.8}
            style={styles.checkRow}>
            <View style={[styles.checkbox, saveToDirectory && styles.checkboxChecked]}>
              {saveToDirectory ? <CheckIcon size={15} color={colors.primary} /> : null}
            </View>
            <Text style={styles.checkLabel}>Save to directory of beneficiary</Text>
          </TouchableOpacity>

          <AppButton title="Confirm" onPress={handleConfirm} disabled={!isValid} />
        </View>
      </KeyboardAvoidingWrapper>

      <BottomSheetPicker
        visible={accountPickerOpen}
        title="Choose account:"
        selectedId={sourceId}
        options={sourceOptions}
        onSelect={opt => setSourceId(opt.id)}
        onClose={() => setAccountPickerOpen(false)}
      />

      <BottomSheetPicker
        visible={bankPickerOpen}
        title="Choose beneficiary bank"
        searchable
        selectedId={selectedBank?.id}
        options={BANKS.map(b => ({id: b.id, label: b.name}))}
        onSelect={opt => {
          setBankId(opt.id);
          setBankName(opt.label);
          setBranchName('');
        }}
        onClose={() => setBankPickerOpen(false)}
      />

      <BottomSheetPicker
        visible={branchPickerOpen}
        title="Choose branch"
        selectedId={branchName}
        options={branchOptions}
        onSelect={opt => setBranchName(opt.label)}
        onClose={() => setBranchPickerOpen(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  sectionPad: {
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  tileRow: {
    paddingHorizontal: spacing.lg,
    gap: 12,
    marginBottom: spacing.lg,
  },
  typeTile: {
    width: 118,
    height: 92,
    borderRadius: radii.md,
    padding: 12,
    justifyContent: 'space-between',
  },
  typeTileText: {
    fontFamily: fonts.medium,
    fontSize: 11.5,
    lineHeight: 15,
    color: colors.white,
  },
  benHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  findBenLink: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  chipRowWrap: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  formCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: spacing.lg,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  checkLabel: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textPrimary,
  },
});
