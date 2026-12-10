import React, {useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {FilterChips} from '../../components/SegmentedTabs';
import {BillCategory} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'PaymentHistory'>;

const CHIPS: Array<{id: BillCategory; label: string}> = [
  {id: 'electric', label: 'Electric'},
  {id: 'water', label: 'Water'},
  {id: 'mobile', label: 'Mobile'},
  {id: 'internet', label: 'Internet'},
];

export const PaymentHistoryScreen: React.FC<Props> = ({navigation, route}) => {
  const billHistory = useAppStore(s => s.billHistory);
  const [category, setCategory] = useState<BillCategory>(
    route.params?.initialCategory ?? 'electric',
  );

  const items = useMemo(
    () => billHistory.filter(b => b.category === category),
    [billHistory, category],
  );

  return (
    <View style={styles.root}>
      <AppHeader title="Payment history" onBack={() => navigation.goBack()} />
      <View style={styles.chipsWrap}>
        <FilterChips
          chips={CHIPS}
          activeId={category}
          onChange={id => setCategory(id as BillCategory)}
        />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {items.map(item => (
          <View key={item.id} style={[styles.card, shadows.card]}>
            <View style={styles.topRow}>
              <Text style={styles.month}>{item.month}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>

            <View style={styles.bottomRow}>
              <View style={styles.pair}>
                <Text style={styles.label}>Status </Text>
                <Text
                  style={[
                    styles.statusValue,
                    {color: item.status === 'Succeeded' ? colors.primary : colors.coral},
                  ]}>
                  {item.status}
                </Text>
              </View>

              <View style={styles.pair}>
                <Text style={styles.label}>Amount </Text>
                <Text style={styles.amountValue}>{formatCurrency(item.amount)}</Text>
              </View>
            </View>

            {item.company ? (
              <View style={styles.companyRow}>
                <Text style={styles.label}>Company </Text>
                <Text style={styles.companyValue}>{item.company}</Text>
              </View>
            ) : null}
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
  chipsWrap: {
    backgroundColor: colors.white,
    paddingTop: spacing.xs,
  },
  content: {
    padding: spacing.lg,
    gap: 14,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  month: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pair: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },
  statusValue: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    marginLeft: 6,
  },
  amountValue: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.primary,
    marginLeft: 6,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  companyValue: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.primary,
    marginLeft: 6,
  },
});
