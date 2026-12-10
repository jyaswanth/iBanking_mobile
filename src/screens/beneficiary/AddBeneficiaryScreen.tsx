import React, {useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AppInput, DropdownField} from '../../components/AppInput';
import {BottomSheetPicker} from '../../components/BottomSheetPicker';
import {BankIcon, CreditCardShortcutIcon, PlusIcon} from '../../components/Icons';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {BANKS, TransferType} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'AddBeneficiary'>;

export const AddBeneficiaryScreen: React.FC<Props> = ({navigation}) => {
  const user = useAppStore(s => s.user);
  const setDraft = useAppStore(s => s.setDraft);

  const [group, setGroup] = useState<TransferType>('another_bank');
  const [bankId, setBankId] = useState('');
  const [bankName, setBankName] = useState('');
  const [branchName, setBranchName] = useState('');
  const [name, setName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  const [bankPickerOpen, setBankPickerOpen] = useState(false);
  const [branchPickerOpen, setBranchPickerOpen] = useState(false);

  const selectedBank = useMemo(() => BANKS.find(b => b.id === bankId), [bankId]);
  const branchOptions = useMemo(
    () => (selectedBank?.branches ?? ['New York', 'Los Angeles', 'Chicago']).map(b => ({id: b, label: b})),
    [selectedBank],
  );

  const isAnotherBank = group === 'another_bank';
  const isValid =
    name.trim().length >= 2 &&
    accountNumber.replace(/\s/g, '').length >= 6 &&
    (!isAnotherBank || (bankName.length > 0 && branchName.length > 0));

  const handleSave = () => {
    if (!isValid) {
      return;
    }
    setDraft({
      beneficiary: {
        group,
        bankName: isAnotherBank ? bankName : undefined,
        branchName: isAnotherBank ? branchName : undefined,
        name: name.trim(),
        accountNumber: accountNumber.trim(),
      },
    });
    navigation.navigate('ConfirmBeneficiary');
  };

  const tiles: Array<{id: TransferType; label: string; activeColor: string}> = [
    {id: 'card', label: 'Transfer via\ncard number', activeColor: colors.primary},
    {id: 'same_bank', label: 'Transfer to\nthe same bank', activeColor: colors.primary},
    {id: 'another_bank', label: 'Transfer to\nanother bank', activeColor: colors.orange},
  ];

  return (
    <View style={styles.root}>
      <AppHeader title="Add new" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.scrollContent}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatarCircle}>
            <View style={styles.plusBadge}>
              <PlusIcon size={16} color={colors.white} />
            </View>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tileRow}>
          {tiles.map(t => {
            const active = group === t.id;
            return (
              <TouchableOpacity
                key={t.id}
                onPress={() => setGroup(t.id)}
                activeOpacity={0.85}
                style={[styles.typeTile, {backgroundColor: active ? t.activeColor : '#E0E0E0'}]}>
                {t.id === 'another_bank' ? (
                  <BankIcon size={24} color={colors.white} />
                ) : (
                  <CreditCardShortcutIcon size={24} color={colors.white} />
                )}
                <Text style={styles.typeTileText}>{t.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={[styles.formCard, shadows.card]}>
          {isAnotherBank && (
            <>
              <DropdownField
                label="Choose bank"
                placeholder="Choose bank"
                value={bankName}
                upDown
                onPress={() => setBankPickerOpen(true)}
              />
              <DropdownField
                label="Choose branch"
                placeholder="Choose branch"
                value={branchName}
                upDown
                onPress={() => setBranchPickerOpen(true)}
              />
            </>
          )}

          <AppInput
            label="Transaction name"
            value={name}
            onChangeText={setName}
            placeholder="Transaction name"
          />

          <AppInput
            label="Card number"
            value={accountNumber}
            onChangeText={setAccountNumber}
            placeholder="Card number"
            keyboardType="number-pad"
          />

          <AppButton
            title="Save to directory"
            onPress={handleSave}
            disabled={!isValid}
            style={styles.saveBtn}
          />
        </View>
      </KeyboardAvoidingWrapper>

      <BottomSheetPicker
        visible={bankPickerOpen}
        title="Choose beneficiary bank"
        searchable
        selectedId={bankId}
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
    paddingBottom: spacing.xxl,
  },
  avatarWrap: {
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  avatarCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: colors.primarySoft,
    position: 'relative',
  },
  plusBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.primary,
    marginTop: spacing.md,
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
  formCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  saveBtn: {
    marginTop: spacing.sm,
  },
});
