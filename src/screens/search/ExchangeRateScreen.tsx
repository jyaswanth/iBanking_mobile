import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {EXCHANGE_RATES_TABLE} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {colors, fonts, radii, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'ExchangeRate'>;

export const ExchangeRateScreen: React.FC<Props> = ({navigation}) => {
  return (
    <View style={styles.root}>
      <AppHeader title="Exchange rate" onBack={() => navigation.goBack()} />
      <View style={styles.headerRow}>
        <Text style={[styles.colHeader, styles.colCountry]}>Country</Text>
        <Text style={[styles.colHeader, styles.colNum]}>Buy</Text>
        <Text style={[styles.colHeader, styles.colNum]}>Sell</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {EXCHANGE_RATES_TABLE.map(row => (
          <View key={row.id} style={styles.row}>
            <View style={[styles.countryCell, styles.colCountry]}>
              <View style={styles.flagBadge}>
                <Text style={styles.flagText}>{row.flag}</Text>
              </View>
              <Text style={styles.cellText}>{row.country}</Text>
            </View>
            <Text style={[styles.cellText, styles.colNum]}>{row.buy}</Text>
            <Text style={[styles.cellText, styles.colNum]}>{row.sell}</Text>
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
  colCountry: {
    flex: 2,
  },
  colNum: {
    flex: 1,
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
  countryCell: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagBadge: {
    width: 34,
    height: 24,
    borderRadius: radii.sm / 2,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  flagText: {
    fontFamily: fonts.bold,
    fontSize: 11,
    color: colors.primary,
  },
  cellText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
  },
});
