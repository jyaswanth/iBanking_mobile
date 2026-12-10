import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, fonts, radii, shadows, spacing} from '../theme';

export interface ReceiptRow {
  label: string;
  value: string;
  highlight?: boolean;
}

interface BillReceiptCardProps {
  title?: string;
  rows: ReceiptRow[];
  feeLabel?: string;
  feeValue?: string;
  taxValue?: string;
  totalValue: string;
}

/**
 * White bill/receipt card with dashed divider and coral TOTAL row.
 */
export const BillReceiptCard: React.FC<BillReceiptCardProps> = ({
  title = 'All the Bills',
  rows,
  feeLabel,
  feeValue,
  taxValue,
  totalValue,
}) => {
  return (
    <View style={[styles.card, shadows.card]}>
      <Text style={styles.title}>{title}</Text>

      {rows.map(r => (
        <View key={r.label} style={styles.row}>
          <Text style={styles.label}>{r.label}</Text>
          <Text style={[styles.value, r.highlight && styles.highlightValue]}>{r.value}</Text>
        </View>
      ))}

      {feeLabel && feeValue ? (
        <>
          <View style={styles.dashedDivider} />
          <View style={styles.row}>
            <Text style={styles.feeLabel}>{feeLabel}</Text>
            <Text style={styles.feeValue}>{feeValue}</Text>
          </View>
        </>
      ) : null}

      {taxValue ? (
        <>
          <View style={styles.dashedDivider} />
          <View style={styles.row}>
            <Text style={styles.feeLabel}>Tax</Text>
            <Text style={styles.feeValue}>{taxValue}</Text>
          </View>
        </>
      ) : null}

      <View style={styles.dashedDivider} />
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>TOTAL</Text>
        <Text style={styles.totalValue}>{totalValue}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 6,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSecondary,
    flex: 1,
  },
  value: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.textPrimary,
    flex: 1.4,
    textAlign: 'right',
  },
  highlightValue: {
    color: colors.primary,
  },
  dashedDivider: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borderLight,
    marginVertical: 8,
  },
  feeLabel: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textSecondary,
  },
  feeValue: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.primary,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 6,
  },
  totalLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  totalValue: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.coral,
  },
});
