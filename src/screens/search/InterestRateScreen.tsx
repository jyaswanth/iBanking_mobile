import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {INTEREST_RATES_TABLE} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {colors, fonts, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'InterestRate'>;

export const InterestRateScreen: React.FC<Props> = ({navigation}) => {
  return (
    <View style={styles.root}>
      <AppHeader title="Interest rate" onBack={() => navigation.goBack()} />
      <View style={styles.headerRow}>
        <Text style={[styles.colHeader, styles.colKind]}>Interest kind</Text>
        <Text style={[styles.colHeader, styles.colDeposit]}>Deposit</Text>
        <Text style={[styles.colHeader, styles.colRate]}>Rate</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {INTEREST_RATES_TABLE.map(row => (
          <View key={row.id} style={styles.row}>
            <Text style={[styles.cellText, styles.colKind]}>{row.kind}</Text>
            <Text style={[styles.cellText, styles.colDeposit]}>{row.deposit}</Text>
            <Text style={[styles.rateText, styles.colRate]}>{row.rate}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  headerRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  colHeader: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.textSecondary,
  },
  colKind: {
    flex: 2,
  },
  colDeposit: {
    flex: 0.8,
    textAlign: 'center',
  },
  colRate: {
    flex: 0.9,
    textAlign: 'right',
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  cellText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
  },
  rateText: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.primary,
  },
});
