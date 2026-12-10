import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {VerificationSection} from '../../components/VerificationSection';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'ConfirmPrepaid'>;

export const ConfirmPrepaidScreen: React.FC<Props> = ({navigation}) => {
  const draft = useAppStore(s => s.draft.prepaid);
  const completePrepaid = useAppStore(s => s.completePrepaid);

  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (!draft) {
      navigation.replace('MobilePrepaid');
    }
  }, [draft, navigation]);

  if (!draft) {
    return null;
  }

  const handleConfirm = () => {
    if (!verified) {
      return;
    }
    completePrepaid();
    navigation.navigate('TransactionSuccess', {
      title: 'Payment success!',
      message: 'You have successfully paid mobile prepaid!',
    });
  };

  const rows = [
    {label: 'From', value: draft.sourceLabel},
    {label: 'To', value: draft.phoneNumber},
    {label: 'Amount', value: formatCurrency(draft.amount)},
  ];

  return (
    <View style={styles.root}>
      <AppHeader title="Confirm" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <Text style={styles.sectionHeader}>Confirm transaction information</Text>

        {rows.map(r => (
          <View key={r.label} style={styles.fieldBlock}>
            <Text style={styles.label}>{r.label}</Text>
            <View style={styles.readOnlyBox}>
              <Text style={styles.valueText}>{r.value}</Text>
            </View>
          </View>
        ))}

        <VerificationSection
          contextLabel={`mobile prepaid of ${formatCurrency(draft.amount)}`}
          verified={verified}
          onVerified={() => setVerified(true)}
        />

        <AppButton title="Confirm" onPress={handleConfirm} disabled={!verified} style={styles.btn} />
      </KeyboardAvoidingWrapper>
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
  sectionHeader: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  fieldBlock: {
    marginBottom: spacing.md,
  },
  label: {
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
  valueText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
  },
  btn: {
    marginTop: spacing.lg,
  },
});
