import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'DepositList'>;

export const DepositListScreen: React.FC<Props> = ({navigation}) => {
  const deposits = useAppStore(s => s.deposits);

  return (
    <View style={styles.root}>
      <AppHeader title="Management" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {deposits.map(dep => (
          <View key={dep.id} style={[styles.card, shadows.card]}>
            <View style={styles.headerRow}>
              <Text style={styles.accountLabel}>Account</Text>
              <Text style={styles.accountValue}>{dep.accountNumber}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>From</Text>
              <Text style={styles.value}>{dep.fromDate}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>To</Text>
              <Text style={styles.value}>{dep.toDate}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Time deposit</Text>
              <Text style={styles.value}>{dep.termMonths} months</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Interest rate</Text>
              <Text style={styles.value}>{dep.interestRate}%</Text>
            </View>
          </View>
        ))}
      </ScrollView>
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
    gap: 16,
    paddingBottom: spacing.xxl,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  accountLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  accountValue: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  value: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.primary,
  },
});
