import React, {useMemo, useState} from 'react';
import {ScrollView, StyleSheet, TextInput, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {BeneficiaryGroupedList} from '../../components/BeneficiaryComponents';
import {CloseIcon, PlusIcon, SearchIcon} from '../../components/Icons';
import {BeneficiaryItem} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'Beneficiary'>;

export const BeneficiaryScreen: React.FC<Props> = ({navigation, route}) => {
  const insets = useSafeAreaInsets();
  const selectFor = route.params?.selectFor;
  const beneficiaries = useAppStore(s => s.beneficiaries);
  const draft = useAppStore(s => s.draft);
  const setDraft = useAppStore(s => s.setDraft);

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return beneficiaries;
    }
    return beneficiaries.filter(
      b =>
        b.name.toLowerCase().includes(q) ||
        b.accountNumber.toLowerCase().includes(q) ||
        b.bankName?.toLowerCase().includes(q),
    );
  }, [beneficiaries, query]);

  const handleSelect = (item: BeneficiaryItem) => {
    if (selectFor === 'transfer') {
      const existing = draft.transfer ?? {
        sourceId: '',
        sourceLabel: '',
        transferType: item.group,
        recipientName: '',
        recipientAccount: '',
        amount: 0,
        fee: 0,
        note: '',
        saveToDirectory: false,
      };
      setDraft({
        transfer: {
          ...existing,
          transferType: item.group,
          bankName: item.bankName,
          branchName: item.branchName,
          recipientName: item.name,
          recipientAccount: item.accountNumber,
          fee: item.group === 'another_bank' ? 10 : 0,
        },
      });
      navigation.goBack();
      return;
    }

    if (selectFor === 'prepaid') {
      const existing = draft.prepaid ?? {
        sourceId: '',
        sourceLabel: '',
        phoneNumber: '',
        amount: 10,
      };
      setDraft({
        prepaid: {
          ...existing,
          beneficiaryName: item.name,
          phoneNumber: item.accountNumber,
        },
      });
      navigation.goBack();
      return;
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Beneficiary"
        onBack={() => navigation.goBack()}
        rightElement={
          <TouchableOpacity
            onPress={() => {
              setSearchOpen(o => !o);
              if (searchOpen) {
                setQuery('');
              }
            }}
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
            {searchOpen ? <CloseIcon size={22} /> : <SearchIcon size={22} color={colors.textPrimary} />}
          </TouchableOpacity>
        }
      />

      {searchOpen && (
        <View style={styles.searchWrap}>
          <View style={styles.searchBox}>
            <SearchIcon size={18} color={colors.textSecondary} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search beneficiary or account"
              placeholderTextColor={colors.textMuted}
              style={styles.searchInput}
              autoFocus
            />
          </View>
        </View>
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <BeneficiaryGroupedList beneficiaries={filtered} onPressItem={handleSelect} />
      </ScrollView>

      {!selectFor && (
        <TouchableOpacity
          onPress={() => navigation.navigate('AddBeneficiary')}
          activeOpacity={0.85}
          style={[styles.fab, shadows.floating, {bottom: Math.max(insets.bottom, 20) + 8}]}>
          <PlusIcon size={28} color={colors.white} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchWrap: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  searchBox: {
    height: 42,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  fab: {
    position: 'absolute',
    right: 22,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
