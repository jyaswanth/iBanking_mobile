import React, {useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Svg, {Line, Rect} from 'react-native-svg';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {BankCardVisual} from '../../components/BankCardVisual';
import {
  BillShortcutIcon,
  CreditCardShortcutIcon,
  PiggyShortcutIcon,
  PrepaidShortcutIcon,
  TransferShortcutIcon,
  WalletIcon,
  WithdrawShortcutIcon,
} from '../../components/Icons';
import {REPORT_CHART_MONTHS, TransactionItem} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'TransactionReport'>;

export const TransactionReportScreen: React.FC<Props> = ({navigation}) => {
  const cards = useAppStore(s => s.cards);
  const transactions = useAppStore(s => s.transactions);
  const [activeMonth, setActiveMonth] = useState('Apr');

  const activeMonthData = useMemo(
    () => REPORT_CHART_MONTHS.find(m => m.month === activeMonth) ?? REPORT_CHART_MONTHS[3],
    [activeMonth],
  );

  const todayTx = useMemo(
    () => transactions.filter(t => t.dateGroup === 'Today'),
    [transactions],
  );
  const yesterdayTx = useMemo(
    () => transactions.filter(t => t.dateGroup === 'Yesterday'),
    [transactions],
  );

  const getIconBg = (type: TransactionItem['iconType']) => {
    switch (type) {
      case 'water':
      case 'transfer':
        return colors.primary;
      case 'income':
        return colors.coral;
      case 'electric':
        return colors.blue;
      case 'internet':
        return colors.teal;
      case 'prepaid':
      case 'credit':
        return colors.orange;
      case 'withdraw':
      case 'save':
        return colors.primaryLight;
    }
  };

  const renderIcon = (type: TransactionItem['iconType']) => {
    switch (type) {
      case 'water':
        return <WithdrawShortcutIcon size={20} color={colors.white} />;
      case 'income':
        return <BillShortcutIcon size={20} color={colors.white} />;
      case 'electric':
        return <TransferShortcutIcon size={20} color={colors.white} />;
      case 'internet':
        return <BillShortcutIcon size={20} color={colors.white} />;
      case 'prepaid':
        return <PrepaidShortcutIcon size={20} color={colors.white} />;
      case 'credit':
        return <CreditCardShortcutIcon size={20} color={colors.white} />;
      case 'save':
        return <PiggyShortcutIcon size={20} color={colors.white} />;
      default:
        return <WalletIcon size={20} color={colors.white} />;
    }
  };

  const renderTxList = (groupTitle: string, items: TransactionItem[]) => {
    if (items.length === 0) {
      return null;
    }
    return (
      <View style={styles.groupBlock}>
        <Text style={styles.groupTitle}>{groupTitle}</Text>
        {items.map(tx => {
          const isPositive = tx.amount >= 0;
          return (
            <View key={tx.id} style={styles.txRow}>
              <View style={[styles.txIcon, {backgroundColor: getIconBg(tx.iconType)}]}>
                {renderIcon(tx.iconType)}
              </View>
              <View style={styles.txInfo}>
                <Text style={styles.txTitle}>{tx.title}</Text>
                <Text style={styles.txStatus}>{tx.status}</Text>
              </View>
              <Text style={[styles.txAmount, {color: isPositive ? colors.primary : colors.coral}]}>
                {formatCurrency(tx.amount, {signed: true})}
              </Text>
            </View>
          );
        })}
      </View>
    );
  };

  const maxVal = 3400;

  return (
    <View style={styles.root}>
      <AppHeader
        title="Transaction report"
        variant="indigo"
        onBack={() => navigation.goBack()}
      />
      <View style={styles.sheet}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {cards[0] ? (
            <View style={styles.cardWrap}>
              <BankCardVisual card={cards[0]} stacked />
            </View>
          ) : null}

          <View style={[styles.chartCard, shadows.card]}>
            <Text style={styles.balanceLabel}>Balance</Text>
            <View style={styles.balanceRow}>
              <Text style={styles.balanceAmount}>
                {activeMonthData.income - activeMonthData.expense}
              </Text>
              <Text style={styles.balanceUnit}> USD</Text>
            </View>

            <View style={styles.svgWrap}>
              <Svg width="100%" height={130} viewBox="0 0 300 130">
                {[25, 50, 75, 100].map(y => (
                  <Line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="300"
                    y2={y}
                    stroke={colors.borderLight}
                    strokeDasharray="4,4"
                    strokeWidth={1}
                  />
                ))}
                {REPORT_CHART_MONTHS.map((m, idx) => {
                  const x = 18 + idx * 48;
                  const incHeight = Math.round((m.income / maxVal) * 52);
                  const expHeight = Math.round((m.expense / maxVal) * 44);
                  const isActive = m.month === activeMonth;
                  return (
                    <React.Fragment key={m.month}>
                      <Rect
                        x={x}
                        y={68 - incHeight}
                        width={8}
                        height={incHeight}
                        rx={4}
                        fill={isActive ? colors.primary : '#8F87E0'}
                      />
                      <Rect
                        x={x}
                        y={72}
                        width={8}
                        height={expHeight}
                        rx={4}
                        fill={isActive ? colors.coral : '#FF8DA4'}
                      />
                    </React.Fragment>
                  );
                })}
              </Svg>
            </View>

            <View style={styles.monthRow}>
              {REPORT_CHART_MONTHS.map(m => {
                const active = m.month === activeMonth;
                return (
                  <TouchableOpacity
                    key={m.month}
                    onPress={() => setActiveMonth(m.month)}
                    style={styles.monthBtn}>
                    <Text style={[styles.monthText, active && styles.monthTextActive]}>
                      {m.month}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {renderTxList('Today', todayTx)}
          {renderTxList('Yesterday', yesterdayTx)}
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
    backgroundColor: colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  cardWrap: {
    marginBottom: spacing.xl,
  },
  chartCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  balanceLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.textPrimary,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 2,
    marginBottom: spacing.sm,
  },
  balanceAmount: {
    fontFamily: fonts.bold,
    fontSize: 28,
    color: colors.primary,
  },
  balanceUnit: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  svgWrap: {
    height: 130,
  },
  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  monthBtn: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  monthText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },
  monthTextActive: {
    fontFamily: fonts.semiBold,
    color: colors.primary,
  },
  groupBlock: {
    marginBottom: spacing.lg,
  },
  groupTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  txIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txInfo: {
    flex: 1,
    marginLeft: 12,
  },
  txTitle: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textPrimary,
  },
  txStatus: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  txAmount: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
  },
});
