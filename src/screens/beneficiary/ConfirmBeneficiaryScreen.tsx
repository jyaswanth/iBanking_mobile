import React, {useEffect} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AvatarCircle} from '../../components/BeneficiaryComponents';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'ConfirmBeneficiary'>;

export const ConfirmBeneficiaryScreen: React.FC<Props> = ({navigation}) => {
  const user = useAppStore(s => s.user);
  const draft = useAppStore(s => s.draft.beneficiary);
  const addBeneficiary = useAppStore(s => s.addBeneficiary);
  const clearDraft = useAppStore(s => s.clearDraft);
  const showToast = useAppStore(s => s.showToast);

  useEffect(() => {
    if (!draft) {
      navigation.goBack();
    }
  }, [draft, navigation]);

  if (!draft) {
    return null;
  }

  const handleConfirm = () => {
    addBeneficiary({
      name: draft.name,
      accountNumber: draft.accountNumber,
      group: draft.group,
      bankName: draft.bankName,
      branchName: draft.branchName,
      avatarKey: 'push',
    });
    clearDraft('beneficiary');
    showToast(`${draft.name} added to beneficiary directory!`, 'success');
    navigation.navigate('Beneficiary');
  };

  const rows = [
    ...(draft.bankName ? [{label: 'Bank', value: draft.bankName}] : []),
    ...(draft.branchName ? [{label: 'Branch', value: draft.branchName}] : []),
    {label: 'Transaction name', value: draft.name},
    {label: 'Card number', value: draft.accountNumber},
  ];

  return (
    <View style={styles.root}>
      <AppHeader title="Beneficiary" variant="indigo" onBack={() => navigation.goBack()} />
      <View style={styles.sheet}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.avatarWrap}>
            <AvatarCircle name={user.name} avatarKey="push" size={88} />
            <Text style={styles.userName}>{user.name}</Text>
          </View>

          <View style={[styles.card, shadows.card]}>
            {rows.map(r => (
              <View key={r.label} style={styles.fieldBlock}>
                <Text style={styles.fieldLabel}>{r.label}</Text>
                <View style={styles.readOnlyBox}>
                  <Text style={styles.readOnlyText}>{r.value}</Text>
                </View>
              </View>
            ))}

            <AppButton title="Confirm" onPress={handleConfirm} style={styles.btn} />
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  sheet: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  avatarWrap: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  userName: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.primary,
    marginTop: spacing.md,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  fieldBlock: {
    marginBottom: spacing.md,
  },
  fieldLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  readOnlyBox: {
    height: 46,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  readOnlyText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
  },
  btn: {
    marginTop: spacing.sm,
  },
});
